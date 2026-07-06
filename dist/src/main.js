"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
require("dotenv/config");
const path_1 = require("path");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'public'));
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle(' 🌟Welcome to Crayon-Market 🌟')
        .setDescription('💜❤️💛💚🩵🧡💙💜💜 떡잎마을 최고의 굿즈 쇼핑몰 API 문서입니다.💜❤️💛💚🩵🧡💙💜💜')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    swagger_1.SwaggerModule.setup('docs', app, swagger_1.SwaggerModule.createDocument(app, config));
    await app.listen(process.env.PORT ?? 3000);
    console.log(`prisma 관계형 쇼핑몰 시작 :http://localhost:${process.env.PORT} (Swagger 문서 : /docs)`);
}
bootstrap();
//# sourceMappingURL=main.js.map