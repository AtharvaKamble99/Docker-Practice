FROM ubuntu:latest

RUN apt-get update && apt-get install -y npm nodejs

WORKDIR /app

COPY package.json package.json 
COPY index.js index.js
COPY package-lock.json package-lock.json    

EXPOSE 4000 

RUN npm install 

CMD ["node","index.js"]