import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Experience {
  @Field(() => Int)
  id: number;

  @Field()
  company: string;

  @Field()
  role: string;

  @Field()
  period: string;

  @Field()
  highlight: string;
}
