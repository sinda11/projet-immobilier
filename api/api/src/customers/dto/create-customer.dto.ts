import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";




export class CreateCustomerDto {
@ApiProperty({
    type:String,
    description:'this is a required property',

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
adresse:string


@ApiProperty({
    type:Number,
    description:'property is required'
})
@IsNumber()
@IsNotEmpty()
phone:Number
}
