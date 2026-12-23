import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl'

const vertex = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0., 1.); }`

const fragment = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 color;
uniform sampler2D uPaper;
uniform vec2 uSize;      // CSS pixels
uniform float uProgress;
uniform float uLeaving;  // 0: sheet rises to cover the page, 1: sheet carries on out of the top

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float noise(float x) {
  float i = floor(x), f = fract(x);
  return mix(hash(i), hash(i + 1.), f * f * (3. - 2. * f)) * 2. - 1.;
}
float ragged(float x) {
  return noise(x) * .5 + noise(x * 2.7 + 9.) * .27 + noise(x * 7.9 + 31.) * .15 + noise(x * 21. + 57.) * .08;
}

void main() {
  vec2 px = vUv * uSize;
  float force = sin(3.14159265 * uProgress);                 // 5. bend and teeth peak mid-way, vanish at both ends

  float edge = mix(-4., uSize.y + 4., uProgress);            // 1. the line follows progress
  edge += sin(3.14159265 * vUv.x) * force * uSize.y * .18;   // 2. pulled up by the middle
  edge += ragged(px.x / 85.) * force * 34.;                  // 3. teeth

  float inside = (edge - px.y) * (1. - 2. * uLeaving);       // > 0 on the sheet
  float fibre = force * (20. + 22. * ragged(px.x / 34. + 200.)); // 4. second line, its own noise

  float sheet = smoothstep(-.6, .6, inside);
  float torn = smoothstep(-.6, .6, inside + fibre);
  float shadow = force * .4 * exp(min(inside + fibre, 0.) / 22.);

  vec3 paper = texture(uPaper, px / 512.).rgb;
  // minus the tile's average colour, so the sheet matches --ink
  vec3 ink = vec3(.106, .102, .09) + (paper - vec3(.824, .804, .761)) * .5;
  vec3 fluff = paper * 1.16 + ragged(px.x / 7. + px.y / 3.) * .05;

  vec3 rgb = mix(fluff, ink, sheet);
  float alpha = mix(shadow, 1., torn);
  color = vec4(rgb * torn, alpha);
}`

/** Throws when WebGL is not available. */
export function createTear() {
  const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, depth: false, dpr: Math.min(devicePixelRatio, 2) })
  const { gl } = renderer
  const canvas = gl.canvas as HTMLCanvasElement
  canvas.className = 'tear'
  canvas.hidden = true
  canvas.setAttribute('aria-hidden', 'true')
  document.body.append(canvas)

  // Same tile as the page background, so sheet and page are the same stock.
  const paper = new Texture(gl, { wrapS: gl.REPEAT, wrapT: gl.REPEAT })
  const image = new Image()
  image.onload = () => { paper.image = image }
  image.src = '/paper.webp'

  const uniforms = {
    uPaper: { value: paper },
    uSize: { value: [1, 1] },
    uProgress: { value: 0 },
    uLeaving: { value: 0 },
  }
  const mesh = new Mesh(gl, {
    geometry: new Triangle(gl),
    program: new Program(gl, { vertex, fragment, uniforms, depthTest: false }),
  })

  return {
    progress: uniforms.uProgress,
    start(leaving: boolean) {
      renderer.setSize(innerWidth, innerHeight)
      uniforms.uSize.value = [innerWidth, innerHeight]
      uniforms.uLeaving.value = leaving ? 1 : 0
      canvas.hidden = false
    },
    render: () => renderer.render({ scene: mesh }),
    hide() { canvas.hidden = true },
  }
}
