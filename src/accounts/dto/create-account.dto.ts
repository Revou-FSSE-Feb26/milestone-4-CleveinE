import { PartialType } from '@nestjs/mapped-types';
import { IsIn, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateAccountDto {
  @IsNotEmpty()
  @IsNumber()
  user_id: number;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsIn(['cash', 'bank', 'e-wallet'])
  type: 'cash' | 'bank' | 'e-wallet';

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  balance: number;

  @IsOptional()
  created_at?: string;
}

export class UpdateAccountDto extends PartialType(CreateAccountDto) {}
