FROM node:18-alpine
WORKDIR /app
COPY deploy/auth-mock/package.json ./
RUN npm install --omit=dev
COPY deploy/auth-mock/server.js ./
EXPOSE 9081
CMD ["node", "server.js"]
