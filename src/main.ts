import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // Stands in for config validation: a bad value stops the app at startup.
  if (!process.env.GREETING) {
    throw new Error('GREETING is missing from .env');
  }
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
