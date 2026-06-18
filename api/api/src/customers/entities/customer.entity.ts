import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";



export type CustomerDocument=HydratedDocument<Customer>;
@Schema({timestamps:true})
export class Customer {

    items:string
    @Prop ({required:true})
    adresse:string

    @Prop({required:true})
    phone:string
}
export const CustomerSchema=SchemaFactory.createForClass(Customer)
