# How to Explain This Project

This file is for my own preparation. It is not part of the app.
I should be able to explain every file in my own simple words.

## One line for each file

### Backend

- `backend/server.js` - Starts the backend server, connects the database, and connects the expense routes.
- `backend/config/db.js` - Connects the backend to MongoDB Atlas using the secret URI from `.env`.
- `backend/models/Expense.js` - Defines the shape and rules of one expense: title, amount, category, date and note.
- `backend/controllers/expenseController.js` - Does the real work: get, create, update and delete expenses.
- `backend/routes/expenseRoutes.js` - Connects each URL to one controller function.
- `backend/package.json` - Lists backend packages and run commands.
- `backend/.env` - Stores secret values like MongoDB connection string. Never pushed to GitHub.
- `backend/.env.example` - Only shows which variables are needed. It has no real secret values.

### Frontend

- `frontend/src/main.jsx` - Starts the React app and shows `App` on the page.
- `frontend/src/App.jsx` - Main page. It holds state, loads expenses, shows total, and connects all components.
- `frontend/src/api.js` - All frontend functions that call backend APIs using `fetch`.
- `frontend/src/components/ExpenseForm.jsx` - Form for adding and editing an expense.
- `frontend/src/components/FilterBar.jsx` - Search box and category dropdown.
- `frontend/src/components/ExpenseList.jsx` - Shows the list of expenses, or a message if the list is empty.
- `frontend/src/components/ExpenseItem.jsx` - Shows one expense row with Edit and Delete buttons.
- `frontend/src/index.css` - All styling of the app.
- `frontend/vite.config.js` - Vite settings. Its proxy sends `/api` requests to backend port 5000.
- `frontend/index.html` - Main HTML page where React app is loaded.

### Other files

- `.gitignore` - Tells Git which files not to push, like `node_modules` and `.env`.
- `README.md` - Project information, features, setup steps and API table.

## Likely interview questions and simple answers

### 1. How does frontend talk to backend?

Frontend uses `fetch` calls from `api.js`. It sends requests to Express APIs like `GET /api/expenses` and `POST /api/expenses`. Data is sent and received in JSON format. Frontend never talks to MongoDB directly.

### 2. Where is data stored?

Data is stored in MongoDB Atlas, in the `expenses` collection. Mongoose model `Expense.js` defines the shape of each expense document.

### 3. What happens when you click Add Expense?

First, `ExpenseForm` checks title and amount. Then `App.jsx` calls `createExpense` from `api.js`. That sends a POST request to `/api/expenses`. The route calls `createExpense` controller function. Controller saves the expense using Mongoose. After saving, frontend loads the list again, so the new expense appears on screen.

### 4. How does search and filter work?

When I type in search box or select category, `App.jsx` state changes. Then it calls `getExpenses(search, category)`. `api.js` adds query parameters like `?search=chai&category=Food`. Backend controller reads `req.query`, makes a filter object, and uses `Expense.find(filter)` to get matching expenses.

### 5. How did you keep secrets safe?

MongoDB connection string is stored only in `backend/.env` on my laptop. `.env` is added in `.gitignore`, so Git does not push it to GitHub. `.env.example` only shows variable names, not real values.

### 6. Where is validation done?

Validation is done in three places. First in `ExpenseForm` for quick user feedback. Second in controller, where title and amount are checked. Third in Mongoose model, where title is required, amount minimum is 0.01, and category must be from the fixed list.

### 7. What is CORS and why did you use it?

Frontend runs on port 5173 and backend runs on port 5000. Browser normally blocks calls between different ports. `cors()` middleware allows frontend to call backend APIs.

### 8. What is the Vite proxy?

In `vite.config.js`, `/api` requests are forwarded to `http://localhost:5000`. So in frontend I can write `/api/expenses` instead of full backend URL every time.

### 9. How does edit work?

When I click Edit, that expense is saved in `editingExpense` state in `App.jsx`. `ExpenseForm` fills old values using `useEffect`. On submit, frontend sends PUT request with expense id. Backend updates that expense and returns updated data. Then list is loaded again.

### 10. How does delete work?

When I click Delete, first a confirmation box comes. If I confirm, frontend sends DELETE request with expense id. Backend deletes it from MongoDB using `findByIdAndDelete`. Then frontend loads list again.

### 11. How did Code0 help you, and how did you verify it?

<!-- Fill this after using Code0 on this project. Use real examples only. -->

I used Code0 to understand the project structure, trace the add-expense flow, and check where validation is done. I did not trust answers blindly. I opened the files Code0 named and checked them myself, then ran the app to confirm.

### 12. What error did you face and how did you fix it?

<!-- Fill this with a real error from building this project. Do not invent. -->

I will write the real error I faced during setup or running the app, what the error message said, where I checked, and how I fixed it.

### 13. What would you add next?

Next I would add login, so each user can see only their own expenses. After that, a monthly total chart would be useful.

## Practice method

Explain the app out loud once, file by file, without reading.
If any file is hard to explain, simplify that code first.
