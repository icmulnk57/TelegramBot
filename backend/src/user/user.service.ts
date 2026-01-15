import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user/user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(
        @InjectModel(User.name) private userModal: Model<UserDocument>,
    ) {}

   async create(telegramId:string, username?:string):Promise<User>{
       const user= new this.userModal({
        telegramId,
        username,
        subscriptionStatus:false,
        blocked:false,
       })
       return user.save();
   }

  async findByTelegramId(telegramId:string):Promise<User | null>{
      return this.userModal.findOne({telegramId}).exec();
  }

  async findById(id:string):Promise<User | null>{
      return this.userModal.findById(id).exec();
  }

  async updateSubscription(telegramId:string, status:boolean):Promise<User | null>{
      return this.userModal.findOneAndUpdate({telegramId},{subscriptionStatus:status}).exec();
  }













}
