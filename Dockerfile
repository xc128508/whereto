FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm test && npm run build
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3001 DB_PATH=/data/whereto.sqlite COOKIE_SECURE=true
COPY package*.json ./
RUN npm ci --omit=dev && mkdir -p /data && chown node:node /data
COPY --from=build /app/server ./server
COPY --from=build /app/dist ./dist
USER node
VOLUME /data
EXPOSE 3001
CMD ["node","server/index.mjs"]
