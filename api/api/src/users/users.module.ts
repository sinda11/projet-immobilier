import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import{ usersSchema } from './entities/user.entity';
import { Customer, CustomerSchema } from 'src/customers/entities/customer.entity';

@Module({
  imports:[MongooseModule. forFeature([{name:'users', schema:usersSchema
, discriminators:[{name:Customer.name , schema:CustomerSchema}]}])],
  controllers: [UsersController],
  providers: [UsersService],
  exports:[UsersService]
})
export class UsersModule {}
