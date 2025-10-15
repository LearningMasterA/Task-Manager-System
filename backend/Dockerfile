FROM eclipse-temurin:17-jdk-alpine
WORKDIR /app
COPY pom.xml mvnw* ./
COPY .mvn .mvn
RUN true
COPY src src
RUN ./mvnw -q -DskipTests package || mvn -q -DskipTests package
EXPOSE 8080
CMD ["java","-jar","target/taskmanager-0.0.1-SNAPSHOT.jar"]
