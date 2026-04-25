import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ResolveQueueDto {
  @IsString()
  @IsNotEmpty({ message: 'Situation must not be empty.' })
  @MinLength(5, { message: 'Please describe your situation in more detail.' })
  situation: string;
}
