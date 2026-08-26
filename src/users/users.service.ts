import { Injectable } from '@nestjs/common';
import { User } from '../common/types/fintrack.types';

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@fintrack.test',
      password: '$2b$10$alicehashedpassword000000000000000000',
      role: 'user',
      created_at: '2025-01-05T09:00:00.000Z',
    },
    {
      id: 2,
      name: 'Bob Martinez',
      email: 'bob@fintrack.test',
      password: '$2b$10$bobhashedpassword0000000000000000000',
      role: 'user',
      created_at: '2025-01-10T10:30:00.000Z',
    },
    {
      id: 3,
      name: 'Carol Tan',
      email: 'carol@fintrack.test',
      password: '$2b$10$carolhashedpassword00000000000000000',
      role: 'admin',
      created_at: '2025-01-15T08:15:00.000Z',
    },
  ];

  findAll(): User[] {
    return this.users;
  }
}
