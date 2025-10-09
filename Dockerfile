# --- Etapa de Construcción ---
# Usamos una imagen que ya tiene Maven y Java 17 para construir el proyecto
FROM maven:3.8.5-openjdk-17 AS build

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos todo el código del proyecto al contenedor
COPY . .

# Ejecutamos el comando de Maven para crear el archivo .jar
# -DskipTests acelera la construcción al no correr las pruebas
RUN mvn clean package -DskipTests



FROM openjdk:17-jdk-slim


WORKDIR /app


COPY --from=build /app/target/himnario-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]