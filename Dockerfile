FROM node:24-alpine

WORKDIR /app
COPY package.json ./
COPY src ./src
COPY public ./public

ENV NODE_ENV=production
ENV PORT=3080
ENV HOST=0.0.0.0

EXPOSE 3080
VOLUME ["/app/data"]

CMD ["node", "src/server.js"]
