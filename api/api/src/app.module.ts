import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriesModule } from './categories/categories.module';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { CustomersModule } from './customers/customers.module';


@Module({
  imports: [MongooseModule.forRoot("mongodb://127.0.0.1:27017",{dbName:'espritpfe'}),
  CategoriesModule,
  ProductsModule,
  UsersModule,
  AuthModule, 
ConfigModule.forRoot({isGlobal : true}), CustomersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
