import { ApiProperty } from "@nestjs/swagger";
import { IsString,IsNotEmpty } from "class-validator";


export class CreateCategoryDto {
     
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
    description:string


    
    @ApiProperty({
        type:String,
        description:'property is required'
    })
    @IsString()
    @IsNotEmpty()
    file:string;
    
}
