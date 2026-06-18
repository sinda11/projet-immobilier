import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { productSchema } from './entities/product.entity';
import { categorySchema } from 'src/categories/entities/category.entity';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports:[MongooseModule.forFeature([{name:'products', schema:productSchema}]),
MongooseModule.forFeature([{name:'categories',schema:categorySchema}]),
MulterModule.register({
  dest:'./upload'
})],
  controllers: [ProductsController],
  providers: [ProductsService]

})
export class ProductsModule {}
