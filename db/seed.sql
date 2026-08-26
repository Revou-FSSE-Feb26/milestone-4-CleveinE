-- FinTrack seed data
-- Run after schema.sql: psql -U postgres -d fintrack -f db/seed.sql

INSERT INTO users (id, name, email, password, role, created_at) VALUES
    (1, 'Alice Johnson', 'alice@fintrack.test', '$2b$10$alicehashedpassword000000000000000000', 'user', '2025-01-05 09:00:00'),
    (2, 'Bob Martinez', 'bob@fintrack.test', '$2b$10$bobhashedpassword0000000000000000000', 'user', '2025-01-10 10:30:00'),
    (3, 'Carol Tan', 'carol@fintrack.test', '$2b$10$carolhashedpassword00000000000000000', 'admin', '2025-01-15 08:15:00');

SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));

INSERT INTO accounts (id, user_id, name, type, balance, created_at) VALUES
    (1, 1, 'Alice Cash Wallet', 'cash', 1250000.00, '2025-01-05 09:30:00'),
    (2, 1, 'Alice BCA Savings', 'bank', 8750000.50, '2025-01-05 09:35:00'),
    (3, 2, 'Bob Pocket Cash', 'cash', 450000.00, '2025-01-10 11:00:00'),
    (4, 2, 'Bob Mandiri Account', 'bank', 5200000.00, '2025-01-10 11:05:00'),
    (5, 3, 'Carol GoPay', 'e-wallet', 980000.75, '2025-01-15 08:30:00'),
    (6, 3, 'Carol BNI Payroll', 'bank', 12450000.00, '2025-01-15 08:35:00');

SELECT setval('accounts_id_seq', (SELECT MAX(id) FROM accounts));

INSERT INTO categories (id, name, type) VALUES
    (1, 'Salary', 'income'),
    (2, 'Freelance', 'income'),
    (3, 'Food & Dining', 'expense'),
    (4, 'Transportation', 'expense'),
    (5, 'Entertainment', 'expense'),
    (6, 'Utilities', 'expense');

SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

INSERT INTO transactions (id, account_id, category_id, type, amount, description, transaction_date, created_at) VALUES
    (1, 2, 1, 'income', 7500000.00, 'January salary deposit', '2025-01-25', '2025-01-25 08:00:00'),
    (2, 1, 3, 'expense', 85000.00, 'Lunch at warung', '2025-01-26', '2025-01-26 12:30:00'),
    (3, 1, 4, 'expense', 45000.00, 'Grab ride to office', '2025-01-26', '2025-01-26 18:45:00'),
    (4, 2, 6, 'expense', 350000.00, 'Electricity bill', '2025-01-27', '2025-01-27 09:15:00'),
    (5, 1, 5, 'expense', 120000.00, 'Cinema tickets', '2025-01-28', '2025-01-28 20:00:00'),
    (6, 2, 2, 'income', 1500000.00, 'Freelance logo design', '2025-02-01', '2025-02-01 14:00:00'),
    (7, 1, 3, 'expense', 62000.00, 'Groceries', '2025-02-03', '2025-02-03 17:20:00'),
    (8, 4, 1, 'income', 6800000.00, 'February salary', '2025-02-25', '2025-02-25 08:10:00'),
    (9, 3, 3, 'expense', 55000.00, 'Street food dinner', '2025-02-26', '2025-02-26 19:00:00'),
    (10, 4, 4, 'expense', 280000.00, 'Monthly fuel', '2025-02-27', '2025-02-27 07:30:00'),
    (11, 4, 5, 'expense', 199000.00, 'Spotify and game subscription', '2025-02-28', '2025-02-28 21:00:00'),
    (12, 3, 2, 'income', 800000.00, 'Weekend tutoring', '2025-03-02', '2025-03-02 16:00:00'),
    (13, 6, 1, 'income', 9200000.00, 'March payroll', '2025-03-25', '2025-03-25 08:05:00'),
    (14, 5, 3, 'expense', 78000.00, 'Coffee shop', '2025-03-26', '2025-03-26 10:15:00'),
    (15, 5, 4, 'expense', 35000.00, 'TransJakarta top-up', '2025-03-27', '2025-03-27 07:45:00'),
    (16, 6, 6, 'expense', 420000.00, 'Internet and water', '2025-03-28', '2025-03-28 11:00:00'),
    (17, 2, 4, 'expense', 150000.00, 'Taxi to airport', '2025-04-01', '2025-04-01 05:30:00'),
    (18, 1, 5, 'expense', 250000.00, 'Concert ticket', '2025-04-05', '2025-04-05 19:30:00'),
    (19, 4, 3, 'expense', 95000.00, 'Team lunch', '2025-04-08', '2025-04-08 12:00:00'),
    (20, 6, 5, 'expense', 175000.00, 'Netflix annual plan share', '2025-04-10', '2025-04-10 20:45:00'),
    (21, 2, 3, 'transfer', 500000.00, 'Transfer to cash wallet', '2025-04-12', '2025-04-12 09:00:00'),
    (22, 1, 3, 'transfer', 500000.00, 'Received from BCA savings', '2025-04-12', '2025-04-12 09:00:00'),
    (23, 5, 2, 'income', 1200000.00, 'Design commission', '2025-04-15', '2025-04-15 15:00:00'),
    (24, 3, 4, 'expense', 22000.00, 'Ojek to campus', '2025-04-18', '2025-04-18 08:20:00');

SELECT setval('transactions_id_seq', (SELECT MAX(id) FROM transactions));
