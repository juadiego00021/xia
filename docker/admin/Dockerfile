# Multi-stage: npm build con Node 16 (CRA 4 + scripts heredados),
# luego servir el build con nginx alpine.
FROM node:16-alpine AS build
WORKDIR /src
COPY xiafullstack-admin-xia-5e06ede19129/package.json xiafullstack-admin-xia-5e06ede19129/package-lock.json ./
# CI-friendly install. Si el lock falla por versiones obsoletas, fallback a install.
RUN npm ci --legacy-peer-deps || npm install --legacy-peer-deps
COPY xiafullstack-admin-xia-5e06ede19129/ ./
# Sobrescribimos data.js apuntando a localhost
COPY deploy/admin/data.js ./src/data.js
ENV CI=false
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=build /src/build /usr/share/nginx/html
COPY deploy/admin/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
