import { Controller, Get, Post, Body, Patch, Param, Delete ,HttpStatus, Res, UseInterceptors, UploadedFile, UploadedFiles} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { response } from 'express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { format, join } from 'path';
import { unlink } from 'fs';

@Controller('products')
@ApiTags('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiBody({
    schema:{
      type:'object',
      properties:{
      name:{type:'string'},
      description:{type:'string'},
      price:{type:'number'},
      qte:{type:'number'},
      category:{type:'string'},
      files:{
        type:'array',
        items:{
          type:'string',
          format:'binary'
        }
      }
    }}
  })
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FilesInterceptor("files",5,{
      storage:diskStorage({
        destination:"./upload/products",
        filename:(_request,file, callback)=>
        callback(null,`${new Date().getTime()}-${file.originalname}`)
      })
    })
  )
  async createProduct(@Res() response ,@Body() createProductDto: CreateProductDto,
  @UploadedFiles() files) {
   try {
    createProductDto.images=files.map(item=> item.filename)
    const newProduct=await this.productsService.createProduct(createProductDto)
    return response .status(HttpStatus.CREATED).json({
      message:'Product has been created Successfully',
      status :HttpStatus.CREATED,
      data:newProduct
    })
    
   } catch (err) {
    return response .status(HttpStatus.BAD_REQUEST).json({
      message:err.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
    })
   }
  }

  @Get()
 async  findAllproducts(@Res() response) {
    try {
      const productsData = await this.productsService.findAllproducts()
      return response.status(HttpStatus.OK).json({
        message:'all products found successfully',
        status:HttpStatus.OK,
        data:productsData
      })
    } catch (err) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
      
    }
  }

  @Get(':id')
  async findOneproduct(@Param('id') ProductId: string,@Res()response) {
    try {
      const productsData=await this.productsService.findOneproduct(ProductId)
      return response.status(HttpStatus.OK).json({
        message:'one product found successfully',
        status:HttpStatus.OK,
        data:productsData
      })
    } catch (err) {
      return response . status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }

  @Patch(':id')
  async updateproduct(@Res() responce, @Param('id') productId: string, @Body() updateProductDto: UpdateProductDto) {
   try {
    const existingProduct=await this.productsService.updateproduct(productId,updateProductDto)
    return responce. status(HttpStatus.OK).json({
      message:'product has been updated',
      status:HttpStatus.OK,
      data:existingProduct
    })
   } catch (err) {
    return responce.status(HttpStatus.BAD_REQUEST).json({
      message:err.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
    })
    
   }
    
  }

  @Delete(':id')
  async removeproduct(@Res() response, @Param('id') productId: string) {
    try {
      const removeproduct=await this.productsService.removeproduct(productId)
     

      return response .status(HttpStatus.OK).json({
        message:'product delete with succes',
        status:HttpStatus.OK,
        data:removeproduct

      })
    } catch (err) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }
}
