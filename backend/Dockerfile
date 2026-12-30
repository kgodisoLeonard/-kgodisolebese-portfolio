FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY src ./src
COPY db ./db
COPY openapi.yaml ./openapi.yaml

EXPOSE 8090

CMD ["node", "src/server.js"]
