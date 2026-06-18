import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt'; 
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UsersService } from 'src/users/users.service';
import { CreateLoginDto } from './dto/create-login-dto';
import * as argon2 from 'argon2';
import { async } from 'rxjs';
@Injectable()
export class AuthService {
    constructor( private userService:UsersService,
        private configService :ConfigService,
        private jwtService:JwtService){}


async signUp(createUserDto :CreateUserDto):Promise<any>{
    const userExists=await this.userService.findByUsername(
        createUserDto.username
    )
    if(userExists){
        throw new BadRequestException("User already exist")
    }
    const newUser=await this.userService.createUser({
        ...createUserDto
    })
  
}
async getTokens (userId:String , username:String){
    const [accesToken , refreshToken]=await Promise.all([
        this.jwtService.signAsync({
            sub:userId,
            username
        
    
        
        }, 
        {
            secret:this.configService.get<string>('JWT_ACCESS_SECRET'
            ),
            expiresIn:'15m'
            
        }
        ),
        this.jwtService.signAsync(
            {
                sub:userId,
                username
            },
            {
                secret:this.configService.get<string>('JWT_REFRESH_SECRET'),
                expiresIn:'7d'
            }
        )
    ])
    return{
        accesToken,
        refreshToken
    }
}
async signIn(data:CreateLoginDto){
    const user=await this.userService.findByUsername(data.username)

    if(!user) throw new BadRequestException('user does not exist');
    const passwordMateches=await argon2.verify(user.password, data.password)
    if(!passwordMateches)
    throw new BadRequestException('password is incorrect');
    const tokens=await this.getTokens(user._id, user.username)
    await this.updateRefreshToken(user._id,tokens.refreshToken)
    return tokens 
}
async updateRefreshToken(userId:string, refreshToken:string){
    const hashedRefreshToken=await argon2.hash(refreshToken)
    await this.userService.updateUser(userId, {
        refreshToken:hashedRefreshToken
    })
}
async refreshToken(userId:string, refreshToken:string){
    const user = await this.userService.findOneUser(userId)
    if(!user || !user.refreshToken)
    throw new ForbiddenException('Access Denied')

    const refreshTokenMatches=await argon2.verify(
        user.refreshToken,
        refreshToken
    )
    if(!refreshTokenMatches)
    throw new ForbiddenException('Access Denied')

    const Tokens=await this.getTokens(user._id , user.username)
    await this.updateRefreshToken(user.id, Tokens.refreshToken)
}
async logout(userId:string){
    this.userService.updateUser(userId , {refreshToken:null})
}



        






    







}
