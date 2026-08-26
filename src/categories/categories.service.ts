import { Injectable } from '@nestjs/common';
import { Category } from '../common/types/fintrack.types';

@Injectable()
export class CategoriesService {
  private readonly categories: Category[] = [
    { id: 1, name: 'Salary', type: 'income' },
    { id: 2, name: 'Freelance', type: 'income' },
    { id: 3, name: 'Food & Dining', type: 'expense' },
    { id: 4, name: 'Transportation', type: 'expense' },
    { id: 5, name: 'Entertainment', type: 'expense' },
    { id: 6, name: 'Utilities', type: 'expense' },
  ];

  findAll(): Category[] {
    return this.categories;
  }
}
