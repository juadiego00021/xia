# Multi-stage: compila con Maven sobre JDK 8 y corre con JRE 8.
FROM maven:3.8.7-eclipse-temurin-8 AS build
WORKDIR /src
COPY xiafullstack-xia-product-services-ed827b2a051c/pom.xml ./pom.xml
RUN mvn -B -q dependency:go-offline
COPY xiafullstack-xia-product-services-ed827b2a051c/src ./src
# Sobrescribimos application.yml con el nuestro (parametrizado y con YAML válido)
COPY deploy/backend/application.yml ./src/main/resources/application.yml
RUN mvn -B -q -DskipTests package

FROM eclipse-temurin:8-jre
WORKDIR /app
COPY --from=build /src/target/xia-product-services-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 9080
ENTRYPOINT ["java","-jar","/app/app.jar"]
