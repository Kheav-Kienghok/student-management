import { Field, ID, InputType } from '@nestjs/graphql';
import { MinLength, IsDateString, IsUUID, IsOptional } from 'class-validator';

@InputType()
export class UpdateLessonInput {
  @IsOptional()
  @MinLength(1)
  @Field({ nullable: true })
  name?: string;

  @IsOptional()
  @IsDateString()
  @Field({ nullable: true })
  startDate?: string;

  @IsOptional()
  @IsDateString()
  @Field({ nullable: true })
  endDate?: string;

  @IsOptional()
  @IsUUID('4', { each: true })
  @Field(() => [ID], { nullable: true })
  students?: string[];
}
