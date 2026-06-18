import { Controller, Get, Post, Body, Patch, Param, Delete, Res, HttpStatus, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags } from '@nestjs/swagger';
import { response } from 'express';

@Controller('users')
@ApiTags('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  @Get('items')
  async findAllUserByItems(@Res () response,@Query('items') items:string)
  {
    try {
      const data=await this.usersService.findAllUserByItems(items);
      return response.status(HttpStatus.OK).json({
        status:HttpStatus.OK,
        message:"successfully",
        data:data
      })
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        status:HttpStatus.BAD_REQUEST,
        message:error.message,
        data:null
      })
    }
  }  


  @Post()
  async createUser(@Res() response, @Body() createUserDto: CreateUserDto) {
   try {
    const newUser=await this.usersService.createUser(createUserDto)
    return response.status(HttpStatus.CREATED).json({
      message:'user has been created successfully',
      status:HttpStatus.CREATED,
      data:newUser
    })
   } catch (error) {
    return response.status(HttpStatus.BAD_REQUEST).json({
      message:error.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
    })
   }
  }

  @Get()
   async findAllusers(@Res() response) {
    try {
     const usersData = await this.usersService.findAllUsers() 
     return response.status(HttpStatus.OK).json({
      message:'All users found successfully',
      status:HttpStatus.OK,
      data:usersData
     })
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:error.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }

  @Get(':id')
  async findOneUser(@Param('id') userId: string, @Res() response) {
    try {
      const existingUser=await this.usersService.findOneUser(userId)
      return response.status(HttpStatus.OK).json({
        message:'user with this id found successfully',
        status:HttpStatus.OK,
        data:existingUser
      })
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:error.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }

  @Patch(':id')
  async updateUser(@Res() response, @Param('id') UserId: string, @Body() updateUserDto: UpdateUserDto) {
    try {
      const existingUser=await this.usersService.updateUser(UserId,updateUserDto)
      return response.status(HttpStatus.OK).json({
        message:"user has been successflly updated",
        status:HttpStatus.OK,
        data:existingUser
      })
    } catch (error) {
      return response.status(HttpStatus.BAD_REQUEST).json({
        message:error.message,
        status:HttpStatus.BAD_REQUEST,
        data:null
      })
    }
  }

  @Delete(':id')
  async removeUser(@Param('id') UserId: string,@Res() response) {
    try {
      const removeUser=await this.usersService.removeUser(UserId)
      return response.status(HttpStatus.OK).json({
        message:'user successfully deleted',
        status:HttpStatus.OK,
        data:removeUser
      })
    } catch (error) {
     return response.status(HttpStatus.BAD_REQUEST).json({
      message:error.message,
      status:HttpStatus.BAD_REQUEST,
      data:null
     }) 
    }
  }
}
