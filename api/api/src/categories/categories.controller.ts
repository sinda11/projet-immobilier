import { Controller, Get, Post, Body, Patch, Param, Delete, HttpStatus, Res, UseInterceptors, UploadedFile, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { ApiConsumes } from '@nestjs/swagger';
import { response } from 'express';
import { diskStorage } from 'multer';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { unlink } from 'fs';
import { join } from 'path';
import { AccessTokenGuard } from 'src/common/guards/accessToken.guard';

@Controller('categories')
@ApiTags('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @ApiBearerAuth('access-token')
  @UseGuards(AccessTokenGuard)
  @Post()
  @ApiBody({
    schema:{
      type:'object',
      properties:{
      name:{type:'string'},
      description:{type:'string'},
      file:{
        type:'string',
        format:'binary'
      }
    }}
  })
  //configuration swagger 
  @ApiConsumes("multipart/form-data")
  //configuration middleware multer
  @UseInterceptors(
    FileInterceptor("file",{
      storage:diskStorage({
        destination:"./upload/categories",
        filename:(_request,file, callback)=>
        callback(null,`${new Date().getTime()}-${file.originalname}`)
      })
    })
  )


  async createCategory(@Res() response,@Body() createCategoryDto: CreateCategoryDto,
  @UploadedFile() file:Express.Multer.File) {
   try{
    createCategoryDto.file=file.filename
    const newCategory=await this.categoriesService.createCategory(createCategoryDto)
    return response .status(HttpStatus.CREATED).json({
      message:'Category has been created Successfully',
      status :HttpStatus.CREATED,
      data:newCategory
    })

   }
   catch(err){
    return response .status(HttpStatus.BAD_REQUEST).json({
      message:err.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
    })
   }
  }
  @ApiBearerAuth('access-token')
  @Get()
  async findAllcategories(@Res() response) {
   try {
    const categoriesData = await this.categoriesService.findAllCategories()
    return response.status(HttpStatus.OK).json({
      message:'All categories found successfully',
      status:HttpStatus.OK,
      data:categoriesData
    })

    
   } catch (err) {
    return response .status(HttpStatus.BAD_REQUEST).json({
      message:err.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
    })
    
   }
  }

  @Get(':id')
  async findOneCategory(@Param('id') CategoryId: string , @Res() response) {
    try {
      const existingCategory=await this.categoriesService.findOneCategory(CategoryId)
      return response.status(HttpStatus.OK).json({
        message:'All categories found successfully',
        status:HttpStatus.OK,
        data:existingCategory
      })
      
      
    } catch (err) {
      return response .status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
      
    }
    
  }

  @Patch(':id')
  async updateCategory(@Res() response , @Param('id') CategoryId: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    try{
      const existingCategory=await this.categoriesService.updateCategory(CategoryId, updateCategoryDto)
      return response.status(HttpStatus.OK).json({
        message:"Category has been successflly updated",
        status:HttpStatus.OK,
        data:existingCategory
      })

    } catch(err){
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }

  @Delete(':id')
  async removecategory (@Param('id') CategoryId: string ,@Res() response) {
    try {
      const removecategory=await this.categoriesService.removecategory(CategoryId)
      unlink(join(process.cwd(), "./upload/categories/"+removecategory.file),
      (err)=>{
      if(err){
        console.log(err);
        return err
      }
    })



      return response.status(HttpStatus.OK).json({
        message:'category successfully deleted',
        status:HttpStatus.OK,
        data:removecategory
    })}
    catch (err) {
      return response .status(HttpStatus.BAD_REQUEST).json({
        message:err.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      
    })
    }
  }}
