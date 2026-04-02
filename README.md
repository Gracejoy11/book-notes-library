# 📚 Grace's Personal Book Library (Capstone)

A full-stack web application to log books, store personal notes, and view covers via the Open Library API.

## 🚀 Features
- **CRUD Operations:** Add, View, Edit, and Delete book notes.
- **Database Integration:** Powered by PostgreSQL.
- **External API:** Fetches book covers automatically using ISBN.
- **Sorting:** View books by Rating, Title, or Date Read.

## 🛠️ Installation
1. Clone the repository.
2. Run `npm install` to install dependencies (Express, EJS, PG, Axios).
3. Create a PostgreSQL database named `capstone_books`.
4. Run the SQL commands found in `schema.sql` (or paste your CREATE TABLE code here).
5. Update your database credentials in `index.js`.
6. Run `nodemon index.js` and visit `localhost:3000`.

## 🧪 Technologies Used
- Node.js & Express
- EJS (Embedded JavaScript Templates)
- PostgreSQL
- CSS (Custom Styling)

Credits:

Design inspired by Derek Sivers.

Book covers provided by the Open Library API.