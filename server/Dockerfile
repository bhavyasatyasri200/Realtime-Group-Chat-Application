FROM node:18-alpine

WORKDIR /app

# Install curl for Docker healthcheck
RUN apk add --no-cache curl

COPY package.json package-lock.json* ./

RUN npm install --production

COPY . .

EXPOSE 4000

CMD ["npm", "start"]


