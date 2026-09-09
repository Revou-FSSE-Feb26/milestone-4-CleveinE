import { PartialType } from '@nestjs/mapped-types';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsIn(['income', 'expense'])
  type: 'income' | 'expense';
}

export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}
