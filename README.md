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
git clone https://github.com/vaishnavichinchwade2727/Expense-tracker.git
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

![Simple Expense Tracker home page](screenshot.jpg)

## What I Learned

- How frontend and backend talk to each other using APIs
- How CRUD operations work in a MERN application
- How to store data in MongoDB Atlas using Mongoose
- Why secret values should stay in `.env` and never go to GitHub
- How to search and filter data using query parameters

## Code0 Usage

I used Code0 (CodeZero) in VS Code on this project. These are the questions I asked:

### 1. Project structure

Question: "Explain the structure of my expense-tracker app. What are the main frontend and backend files, and how do they talk to each other?"

Code0 explained that the frontend files are in `frontend/src` (`App.jsx`, `api.js` and the components) and the backend files are in `backend` (`server.js`, routes, controller and model). The frontend calls the backend API, and the backend saves data in MongoDB.

I verified this by checking my folders and files in VS Code.

### 2. Validation

Question: "Where does validation happen in my app? What stops an empty title or a zero amount from being saved? Name the exact files."

Code0 said validation happens in three places: the form in the frontend, the controller in the backend, and the Mongoose model. So an empty title or zero amount is stopped before saving.

I verified this in `backend/models/Expense.js`, where title is required and amount must be more than 0.

### 3. Adding a new category

Question: "If I want to add a new category called Health, which files would I need to change? What could break if I change only one place?"

Code0 said I would need to change the category list in the model, the form and the filter. If I change only one place, the new category may show on screen but fail to save, or save but not show in the filter.

I verified the category list myself in `backend/models/Expense.js`: Food, Travel, Shopping, Bills and Other.

## Author

Vaishnavi Shailendra Chinchwade
