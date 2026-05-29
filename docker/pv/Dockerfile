# Multi-stage: npm build con Node 16 (CRA 3 + react-scripts 3.4.3),
# luego servir con nginx alpine.
FROM node:16-alpine AS build
WORKDIR /src
COPY xiafullstack-xia-pv-b9f95797aeb5/package.json xiafullstack-xia-pv-b9f95797aeb5/package-lock.json ./
RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps
COPY xiafullstack-xia-pv-b9f95797aeb5/ ./
COPY deploy/pv/data.js ./src/data.js
ENV CI=false
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=build /src/build /usr/share/nginx/html
COPY deploy/pv/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
