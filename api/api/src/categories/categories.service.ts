import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

import { InjectModel } from '@nestjs/mongoose';
import { ICategory } from './interfaces/category.interface';
import {NotFoundException} from '@nestjs/common'
@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel('categories')
    private categoryModel:Model<ICategory>
  ){}

  async createCategory(createCategoryDto: CreateCategoryDto):Promise<ICategory> {
    const newCategory=new this.categoryModel(createCategoryDto)
    return newCategory.save()
  }

  async findAllCategories():Promise<ICategory[]> {
    const categoriesData=await this.categoryModel.find()
    if(!categoriesData || categoriesData.length==0){
      throw new NotFoundException('categories data not found')
    }
    return categoriesData
   
  }

 async  findOneCategory(CategoryId: string):Promise<ICategory> {
    const existingCategory=await this.categoryModel.findById(CategoryId)

    if(!existingCategory){
      throw new NotFoundException('category  not found with this id')

    }
    return existingCategory
  }

  async updateCategory(CategoryId: string, updateCategoryDto: UpdateCategoryDto) {
    const existingCategory=await this.categoryModel.findByIdAndUpdate(CategoryId , updateCategoryDto , {new:true})
    if(!existingCategory){
      throw new NotFoundException(`Category with id ${CategoryId} not found`)
    }
    return existingCategory
  }

  async removecategory(CategoryId: string):Promise<ICategory> {
    const removecategory=await this.categoryModel.findByIdAndDelete(CategoryId)
    if(!removecategory){
      throw new NotFoundException('category  not found with this id')

    }
    return removecategory
  }

    
  }

