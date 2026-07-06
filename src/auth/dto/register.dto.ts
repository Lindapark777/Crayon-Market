import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

//POST /auth/register요청 본문 email,password, name ROLE ADMIN
export class RegisterDto {
  @ApiProperty({ example: 'JjangGu@demo.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'JjangGu123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '짱구 판매자' })
  @IsString()
  @MinLength(2)
  name: string;

  //가입시에 구매자 판매자를 고를 수 있게
  @ApiProperty({ enum: ['BUYER', 'SELLER'], default: 'BUYER' })
  @IsOptional()
  @IsIn(['BUYER', 'SELLER'])
  role?: 'BUYER' | 'SELLER';
}
