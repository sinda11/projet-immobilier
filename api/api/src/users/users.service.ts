import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IUser } from './interface/user.interface';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel('users')
    private userModel:Model<IUser>
  ){}
  


  async createUser(createUserDto: CreateUserDto):Promise<IUser> {
    const newUser=new this.userModel(createUserDto)
    return newUser.save()
  }

  async findAllUsers():Promise<IUser[]> {
    const usersData=await this.userModel.find()
    if(!usersData || usersData.length==0){
      throw new NotFoundException('users data not found')
    }
    return usersData
  }

  async findOneUser(userId:string): Promise<IUser> {
    const existingUser=await this.userModel.findById(userId)
    if(!existingUser){
      throw new NotFoundException('user with this id not found ')
    }
    return existingUser
  }

  async updateUser(UserId: string, updateUserDto: UpdateUserDto) {
    const existingUser=await this.userModel.findByIdAndUpdate(UserId,updateUserDto,{new:true} )
    if(!existingUser){
      throw new NotFoundException(`user with id ${UserId} not found`)
    }
    return existingUser
  }

  async removeUser(UserId:string) :Promise<IUser>{
    const removeUser=await this.userModel.findByIdAndDelete (UserId)
    if(!removeUser){
      throw new NotFoundException('user not found with this id')
    }
    return removeUser
  }
  async findByUsername(username: string):Promise<IUser>{
    return this.userModel.findOne({ username }).exec();
  }
  async findAllUserByItems(items:string):Promise<IUser []>{
    return this.userModel.find({items}).exec()
  }
}
