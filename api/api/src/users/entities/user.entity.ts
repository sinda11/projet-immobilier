import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as argon2 from 'argon2'
import { HydratedDocument } from "mongoose";
import { Customer } from "src/customers/entities/customer.entity";
export type UserDocument= HydratedDocument<User>;
@Schema({timestamps:true, discriminatorKey:'items'})
export class User {
     @Prop({type:String, required: true, enum:[Customer.name] })
     items:string



    @Prop({required:true})
    name:string


    @Prop({unique:true , required:true})
    username:string


    @Prop({required:true})
    email:string

    @Prop({required:true})
    password:string

    @Prop()
    refreshToken:string

    
}
export const usersSchema=SchemaFactory.createForClass(User).pre('save',
async function () {
    this.password=await argon2.hash(this.password)
    
})
