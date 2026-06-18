import { ApiProperty } from "@nestjs/swagger/dist";
import { IsArray, IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateProductDto {
    @ApiProperty({
        type:String,
        description:'property is required'
    })
    @IsString()
    @IsNotEmpty()
    name:string
    @ApiProperty({
        type:String,
        description:'property is required'
    })
    @IsString()
    @IsNotEmpty()
    description:string
    @ApiProperty({
        type:Number,
        description:'property is required'
    })
    @IsNumber()
    @IsNotEmpty()
    price:number


    @ApiProperty({
        type:Number,
        description:'property is required'
    })
    @IsNumber()
    @IsNotEmpty()
    qte:number



    @ApiProperty({
        type:String,
        description:'property is required'
    })
    @IsString()
    @IsNotEmpty()
    readonly category:string;


    @ApiProperty({
        type:Array,
        description:'property is required'
    })
    @IsArray()
    @IsNotEmpty()
    images:string[];
}
