# FinanzApp Backend

API REST construida con NestJS y Prisma.

## Setup

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Configurar variables de entorno:
   ```bash
   cp .env.example .env
   ```
3. Iniciar base de datos (Docker):
   ```bash
   docker-compose up -d
   ```
4. Ejecutar migraciones:
   ```bash
   npx prisma migrate dev
   ```
5. Iniciar servidor:
   ```bash
   npm run start:dev
   ```

## Documentación
Swagger disponible en: http://localhost:3000/docs
