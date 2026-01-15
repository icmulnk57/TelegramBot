import { Prop, SchemaFactory } from "@nestjs/mongoose";
export type UserDocument = User & Document;

export class User {
   @Prop({ required: true, unique: true, index: true })
  telegramId: string;

  @Prop()
  username?: string;

  @Prop({ default: false })
  subscriptionStatus: boolean;

  @Prop({ default: false })
  blocked: boolean;

  @Prop()
  createdAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
