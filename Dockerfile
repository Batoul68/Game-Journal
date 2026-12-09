FROM node:24-bookworm-slim AS frontend-build
WORKDIR /build/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/index.html frontend/vite.config.ts frontend/tsconfig*.json ./
COPY frontend/src/ src/
RUN npm run build

FROM eclipse-temurin:27-jdk-resolute AS backend-build
WORKDIR /build/backend
COPY backend/.mvn/ .mvn/
COPY backend/mvnw backend/pom.xml ./
COPY backend/src/ src/
COPY --from=frontend-build /build/frontend/dist/ src/main/resources/static/
RUN sh ./mvnw --batch-mode -DskipTests package

FROM eclipse-temurin:27-jre-resolute
WORKDIR /app
COPY --from=backend-build /build/backend/target/game-journal-api-*.jar app.jar
ENV SPRING_PROFILES_ACTIVE=container
USER 10001:10001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
