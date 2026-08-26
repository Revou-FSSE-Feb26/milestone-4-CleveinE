import { Injectable } from '@nestjs/common';
import { Account } from '../common/types/fintrack.types';

@Injectable()
export class AccountsService {
  private readonly accounts: Account[] = [
    {
      id: 1,
      user_id: 1,
      name: 'Alice Cash Wallet',
      type: 'cash',
      balance: '1250000.00',
      created_at: '2025-01-05T09:30:00.000Z',
    },
    {
      id: 2,
      user_id: 1,
      name: 'Alice BCA Savings',
      type: 'bank',
      balance: '8750000.50',
      created_at: '2025-01-05T09:35:00.000Z',
    },
    {
      id: 3,
      user_id: 2,
      name: 'Bob Pocket Cash',
      type: 'cash',
      balance: '450000.00',
      created_at: '2025-01-10T11:00:00.000Z',
    },
    {
      id: 4,
      user_id: 2,
      name: 'Bob Mandiri Account',
      type: 'bank',
      balance: '5200000.00',
      created_at: '2025-01-10T11:05:00.000Z',
    },
    {
      id: 5,
      user_id: 3,
      name: 'Carol GoPay',
      type: 'e-wallet',
      balance: '980000.75',
      created_at: '2025-01-15T08:30:00.000Z',
    },
    {
      id: 6,
      user_id: 3,
      name: 'Carol BNI Payroll',
      type: 'bank',
      balance: '12450000.00',
      created_at: '2025-01-15T08:35:00.000Z',
    },
  ];

  findAll(): Account[] {
    return this.accounts;
  }
}
