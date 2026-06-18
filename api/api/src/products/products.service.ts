import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { IProduct } from './interfaces/product.interface';
import{NotFoundException} from '@nestjs/common'
import { ICategory } from 'src/categories/interfaces/category.interface';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel('products')
    private productModel:Model<IProduct>,
    @InjectModel('categories')
    private categoryModel:Model<ICategory>,
  ){}
  async createProduct(createProductDto: CreateProductDto):Promise<IProduct> {
   const newProduct=new this .productModel(createProductDto)
   await this.categoryModel.updateOne({_id:createProductDto.category},
    {$push:{products:newProduct._id}})
   return newProduct.save()
  }

 async findAllproducts():Promise<IProduct[]> {
  const productsData=await this.productModel.find()
if(!productsData || productsData.length==0){
  throw new NotFoundException('products data not found ')
} 
return productsData }

  async findOneproduct(ProductId:string): Promise<IProduct> {
    const existingProduct=await this.productModel.findById(ProductId)
    if(!existingProduct){
      throw new NotFoundException('product not found with this id')
    }
    return existingProduct
  }

 async  updateproduct(ProductId: string, updateProductDto: UpdateProductDto) {
    const existingProduct=await this.productModel.findByIdAndUpdate(ProductId,updateProductDto, {new:true})
    if(!existingProduct){
      throw new NotFoundException(`product with id${ProductId}not found`)
    }
    return existingProduct
  }

  async removeproduct(productId:string):Promise<IProduct> {
    const removeproduct=await this.productModel.findByIdAndDelete(productId)
    await this.categoryModel.updateOne({_id:removeproduct.category},
      {$pull:{products:removeproduct._id}})
    if(!removeproduct){
      throw new NotFoundException('product with this id not found')
    }
    return removeproduct
  }
}
