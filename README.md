# Simple Expense Tracker

A small MERN stack application to track daily expenses. I made this project to practice full-stack development with MongoDB, Express.js, React.js and Node.js.

Users can add expenses, see the list, edit, delete, search by title, filter by category, and see the total amount.

## Features

- Add a new expense with title, amount, category, date and note
- View all expenses, newest first
- Edit an expense
- Delete an expense with confirmation
- Search expenses by title
- Filter expenses by category: Food, Travel, Shopping, Bills, Other
- Total amount of expenses currently shown
- Simple validation: title is required and amount must be more than 0
- Loading and error messages on screen

## Tech Stack

- **MongoDB Atlas** - cloud database
- **Express.js** - backend API
- **React.js with Vite** - frontend
- **Node.js** - backend runtime
- **Mongoose** - connect backend with MongoDB

## Folder Structure

```text
expense-tracker/
  README.md
  backend/
    package.json
    .env.example
    server.js
    config/
      db.js
    models/
      Expense.js
    routes/
      expenseRoutes.js
    controllers/
      expenseController.js
  frontend/
    package.json
    index.html
    vite.config.js
    src/
      main.jsx
      App.jsx
      api.js
      index.css
      components/
        ExpenseForm.jsx
        ExpenseList.jsx
        ExpenseItem.jsx
        FilterBar.jsx
```

## API Endpoints

| Method | URL | What it does |
|---|---|---|
| GET | `/api/health` | Check backend is running |
| GET | `/api/expenses` | List all expenses, newest first |
| GET | `/api/expenses?category=Food` | Filter by category |
| GET | `/api/expenses?search=chai` | Search title containing text |
| POST | `/api/expenses` | Add new expense |
| PUT | `/api/expenses/:id` | Edit one expense |
| DELETE | `/api/expenses/:id` | Delete one expense |

## How to Run Locally

### 1. Clone the repository

```bash
git clone <repository-url>
cd expense-tracker
```

### 2. Setup MongoDB Atlas

1. Create a free account on MongoDB Atlas.
2. Create a free M0 cluster.
3. Create a database user.
4. In Network Access, allow your current IP address.
5. Copy your connection string.

### 3. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder. You can copy `.env.example` and rename it to `.env`. Then add your own values:

```text
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
```

Never commit the real `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

Backend will run on `http://localhost:5000`. You can check `http://localhost:5000/api/health`.

### 4. Run the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`.

## Screenshots

<!-- Add screenshots here after running the app.
Example:
![Home page](screenshots/home.png)
![Add expense](screenshots/add-expense.png)
-->

Screenshots will be added here.

## What I Learned

- How frontend and backend talk to each other using APIs
- How CRUD operations work in a MERN application
- How to store data in MongoDB Atlas using Mongoose
- Why secret values should stay in `.env` and never go to GitHub
- How to search and filter data using query parameters

## Code0 Usage

<!-- Fill this section after using Code0 on this project.
For each example write:
1. Question I asked
2. Short summary of the answer
3. What I verified myself in my code
-->

I used Code0 on this project to understand the project structure, trace the add-expense flow, check where validation is done, and plan future changes. I verified each answer in my own code before trusting it.

Detailed examples will be added here.

## Author

Vaishnavi Shailendra Chinchwade
