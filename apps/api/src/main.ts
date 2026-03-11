import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const bootstrap = async () => {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  
  await app.listen(3000);
  console.log('API listening on http://localhost:3000');
};

bootstrap();