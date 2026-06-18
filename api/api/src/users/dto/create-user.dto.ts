import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";



export class CreateUserDto {
    @ApiProperty({
        type:String,
        description:'property is required'

})
@IsString()
@IsNotEmpty()
items:string


@ApiProperty({
        type:String,
        description:'property is required'

})
@IsString()
@IsNotEmpty()
name:string;




@ApiProperty({
    type:String,
    description:'property is required'

})

@IsString()
@IsNotEmpty()
username:string;


@ApiProperty({
    type:String,
    description:'property is required'

})
@IsString()
@IsNotEmpty()
email:string;




@ApiProperty({
    type:String,
    description:'property is required'

})
@IsString()
@IsNotEmpty()
password:string


refreshToken:string
}
