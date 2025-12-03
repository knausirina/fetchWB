# your node version
FROM node:20-alpine AS deps-prod

WORKDIR /src

COPY ./package*.json .

RUN npm install --omit=dev

FROM deps-prod AS build

RUN npm install --include=dev

COPY . .

RUN npm run build

FROM node:20-alpine AS prod

WORKDIR /src

COPY --from=build /src/package*.json .
COPY --from=deps-prod /src/node_modules ./node_modules
COPY --from=build /src/dist ./dist