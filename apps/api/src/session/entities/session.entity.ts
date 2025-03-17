import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class Session {
  @Field()
  id: string;

  @Field()
  userId: number;

  @Field()
  accessToken: string;

  @Field()
  expiresAt: Date;

  @Field()
  name: string;

  @Field({ nullable: true })
  avatar?: string;
}