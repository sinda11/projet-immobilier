import { NestFactory } from '@nestjs/core';
import { DocumentBuilder } from '@nestjs/swagger';
import { SwaggerModule } from '@nestjs/swagger/dist';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config=new DocumentBuilder()
  .setTitle('Ecommerce')
  .addTag('categories')
  .addBearerAuth({
    description: `please enter token in following format : Bearer<JWT>`,
    name:'Authorization',
    bearerFormat:'Bearer',
    scheme:'Bearer',
    type:'http',
    in:'Header'
  },
   'access-token')
  .build()
  const document=SwaggerModule.createDocument(app , config)
  SwaggerModule.setup('api' , app, document)
  await app.listen(3000);
}
bootstrap();
