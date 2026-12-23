# The build output is the same for every platform, so build it once on the machine's own.
FROM --platform=$BUILDPLATFORM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm test && npx nuxt build

FROM node:26-alpine
WORKDIR /app
COPY --from=build /app/.output ./
USER node
EXPOSE 3000
CMD ["node", "server/index.mjs"]
