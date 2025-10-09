# --- Etapa de Construcción ---
# CAMBIO: Usamos una imagen con Maven y OpenJDK 21
FROM maven:3.9.6-eclipse-temurin-21 AS build

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos todo el código del proyecto al contenedor
COPY . .

# Ejecutamos el comando de Maven para crear el archivo .jar
RUN mvn clean package -DskipTests


# --- Etapa de Ejecución ---
# CAMBIO: Usamos una imagen ligera con solo OpenJDK 21 para correr la app
FROM openjdk:21-jdk-slim

# Establecemos el directorio de trabajo
WORKDIR /app

# Copiamos solo el archivo .jar compilado de la etapa anterior
COPY --from=build /app/target/himnario-0.0.1-SNAPSHOT.jar app.jar

# El puerto que nuestra aplicación Spring Boot usa por defecto
EXPOSE 8080

# El comando para iniciar la aplicación cuando el contenedor arranque
ENTRYPOINT ["java", "-jar", "app.jar"]