FROM node:20-alpine
WORKDIR /app
COPY package.json config.json server.js ./
COPY src ./src
EXPOSE 4173
ENV HOST=0.0.0.0
CMD ["npm","start"]
