CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(100),
  isbn VARCHAR(20),
  rating INTEGER,
  notes TEXT,
  date_read DATE DEFAULT CURRENT_DATE
);