FROM node:22.18-bullseye AS deps
WORKDIR /usr/src/app
COPY package*.json ./
COPY yarn.lock ./
RUN yarn

FROM deps AS build
WORKDIR /usr/src/app
COPY . .
RUN yarn build

FROM node:22.18-bullseye AS prod
WORKDIR /usr/src/app
ENV NODE_ENV=production

COPY package*.json ./
RUN yarn install --production

COPY --from=build /usr/src/app/dist ./dist
COPY --from=build /usr/src/app/models ./models

EXPOSE 3000
CMD ["node", "dist/app.js"]