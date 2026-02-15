import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 
  // ✅ Validation globale
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // ✅ Swagger
  const config = new DocumentBuilder()
    .setTitle('CollabHub API')
    .setDescription('Workspace / Projects / Tasks management API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  // 👉 Swagger URL → http://localhost:3000/api
  SwaggerModule.setup('api', app, document);

  // ✅ TOUJOURS EN DERNIER
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
