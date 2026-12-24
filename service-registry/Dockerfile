
# Stage 1: Build the application
FROM eclipse-temurin:17-jdk-alpine AS build

WORKDIR /app

# Copy Maven files first (improves Docker caching)
COPY .mvn/ .mvn/
COPY mvnw ./
COPY pom.xml ./

# Make Maven Wrapper executable
RUN chmod +x mvnw

# Download dependencies
RUN ./mvnw dependency:go-offline

# Copy source code
COPY src/ src/

# Build the JAR file
RUN ./mvnw clean package -DskipTests


# Stage 2: Run the application
FROM eclipse-temurin:17-jre-alpine

WORKDIR /app

# Copy only the JAR from the build stage
COPY --from=build /app/target/*.jar app.jar

# Eureka server port
EXPOSE 8761

# Start the application
ENTRYPOINT ["java", "-jar", "app.jar"]
