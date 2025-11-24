FROM node:latest

WORKDIR /app

COPY package.json package.json

COPY index.js index.js

COPY package-lock.json package-lock.json

EXPOSE 3000

RUN npm install 

CMD ["node","index.js"]