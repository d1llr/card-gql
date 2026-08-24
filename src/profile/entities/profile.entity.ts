import { ObjectType, Field, Int, Float } from '@nestjs/graphql';
import { Skill } from './skill.entity';
import { Experience } from './experience.entity';

@ObjectType()
export class Profile {
  @Field(() => Int)
  id: number;

  @Field()
  fullName: string;

  @Field()
  title: string;

  @Field()
  summary: string;

  @Field(() => Float)
  yearsExp: number;

  @Field()
  location: string;

  @Field()
  telegram: string;

  @Field()
  github: string;

  @Field()
  leetcode: string;

  @Field()
  email: string;

  @Field(() => [Skill])
  skills: Skill[];

  @Field(() => [Experience])
  experience: Experience[];
}
