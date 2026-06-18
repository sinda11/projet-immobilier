import {Prop , Schema , SchemaFactory } from '@nestjs/mongoose'
import { Document,  SchemaTypes, Types } from 'mongoose'

@Schema({timestamps:true})
export class Product extends Document{
    @Prop({unique:true , required:true})
    name:string

    @Prop ({required:true})
     description:string
    @Prop ({required:true})
    price:number
    @Prop ({required:true})
    qte:number
    @Prop({ type:SchemaTypes.ObjectId,ref: 'categories',required:true})
    category:Types.ObjectId;

    @Prop({required:true})
    images:string[]
}
export const productSchema=SchemaFactory.createForClass(Product)

