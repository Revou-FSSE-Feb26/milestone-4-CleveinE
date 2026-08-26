-- FinTrack sample queries
-- Run: psql -U postgres -d fintrack -f db/queries.sql

-- 1. Filtered SELECT: all expense transactions for Alice's BCA account, newest first
SELECT id, amount, description, transaction_date
FROM transactions
WHERE account_id = 2
  AND type = 'expense'
ORDER BY transaction_date DESC;

-- 2. Three-table JOIN: full transaction detail with user, account, and category names
SELECT
    u.name AS user_name,
    a.name AS account_name,
    c.name AS category_name,
    t.type,
    t.amount,
    t.description,
    t.transaction_date
FROM transactions t
JOIN accounts a ON t.account_id = a.id
JOIN users u ON a.user_id = u.id
JOIN categories c ON t.category_id = c.id
ORDER BY t.transaction_date DESC;

-- 3. GROUP BY: total expense per category per month
SELECT
    DATE_TRUNC('month', t.transaction_date) AS month,
    c.name AS category_name,
    SUM(t.amount) AS total_expense
FROM transactions t
JOIN categories c ON t.category_id = c.id
WHERE t.type = 'expense'
GROUP BY DATE_TRUNC('month', t.transaction_date), c.name
ORDER BY month, total_expense DESC;

-- 4. Advanced (window function): top spending category per user
WITH user_category_totals AS (
    SELECT
        u.id AS user_id,
        u.name AS user_name,
        c.name AS category_name,
        SUM(t.amount) AS total_spent,
        ROW_NUMBER() OVER (
            PARTITION BY u.id
            ORDER BY SUM(t.amount) DESC
        ) AS spending_rank
    FROM transactions t
    JOIN accounts a ON t.account_id = a.id
    JOIN users u ON a.user_id = u.id
    JOIN categories c ON t.category_id = c.id
    WHERE t.type = 'expense'
    GROUP BY u.id, u.name, c.name
)
SELECT user_name, category_name, total_spent
FROM user_category_totals
WHERE spending_rank = 1;

-- 5. LEFT JOIN: categories that have never been used in any transaction
SELECT c.id, c.name, c.type
FROM categories c
LEFT JOIN transactions t ON c.id = t.category_id
WHERE t.id IS NULL;

-- 6. Filtered SELECT: all income transactions in March 2025
SELECT t.id, a.name AS account_name, t.amount, t.description, t.transaction_date
FROM transactions t
JOIN accounts a ON t.account_id = a.id
WHERE t.type = 'income'
  AND t.transaction_date >= '2025-03-01'
  AND t.transaction_date < '2025-04-01'
ORDER BY t.transaction_date;

-- 7. GROUP BY: total account balance per user
SELECT
    u.name AS user_name,
    SUM(a.balance) AS total_balance
FROM accounts a
JOIN users u ON a.user_id = u.id
GROUP BY u.id, u.name
ORDER BY total_balance DESC;

-- 8. Advanced (CTE + subquery): accounts whose balance is below their owner's average balance
WITH user_avg_balance AS (
    SELECT user_id, AVG(balance) AS avg_balance
    FROM accounts
    GROUP BY user_id
)
SELECT
    u.name AS user_name,
    a.name AS account_name,
    a.balance,
    uab.avg_balance
FROM accounts a
JOIN users u ON a.user_id = u.id
JOIN user_avg_balance uab ON a.user_id = uab.user_id
WHERE a.balance < uab.avg_balance;
