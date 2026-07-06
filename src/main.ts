import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import 'dotenv/config';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';

//import { mkdirSync } from 'fs';
//import { UPLOAD_DIR } from './common/upload.config';

async function bootstrap() {
  //mkdirSync(UPLOAD_DIR, { recursive: true }); //디렉토리 밑에 upload

  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(join(__dirname, '..', 'public'));

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const config = new DocumentBuilder()
    .setTitle(' 🌟Welcome to Crayon-Market 🌟')
    .setDescription(
      '💜❤️💛💚🩵🧡💙💜💜 떡잎마을 최고의 굿즈 쇼핑몰 API 문서입니다.💜❤️💛💚🩵🧡💙💜💜',
      //`<img src="https://localhost:3000/images/Jang3.jpg" width="250"/>`,
    )
    .setVersion('1.0')
    .addBearerAuth() // 보호 라우터용 테스트 토큰
    .build();
  SwaggerModule.setup('docs', app, SwaggerModule.createDocument(app, config));

  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `prisma 관계형 쇼핑몰 시작 :http://localhost:${process.env.PORT} (Swagger 문서 : /docs)`,
  );
}
bootstrap();
