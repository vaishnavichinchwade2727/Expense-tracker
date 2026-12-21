// This file does the real work: get, create, update and delete expenses.
const Expense = require("../models/Expense");

// GET /api/expenses
// Also supports search and category filter, for example:
// /api/expenses?search=chai&category=Food
async function getExpenses(req, res) {
  try {
    const { search, category } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }

    if (search) {
      // $regex means: title contains the search text.
      // "i" means capital and small letters are treated the same.
      filter.title = { $regex: search, $options: "i" };
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Could not get expenses" });
  }
}

// POST /api/expenses
async function createExpense(req, res) {
  try {
    const { title, amount, category, date, note } = req.body;

    if (!title || !amount) {
      return res
        .status(400)
        .json({ message: "Title and amount are required" });
    }

    if (Number(amount) <= 0) {
      return res
        .status(400)
        .json({ message: "Amount must be more than 0" });
    }

    const expense = new Expense({
      title,
      amount: Number(amount),
      category,
      date,
      note,
    });

    const savedExpense = await expense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// PUT /api/expenses/:id
async function updateExpense(req, res) {
  try {
    const { title, amount, category, date, note } = req.body;

    if (!title || !amount) {
      return res
        .status(400)
        .json({ message: "Title and amount are required" });
    }

    if (Number(amount) <= 0) {
      return res
        .status(400)
        .json({ message: "Amount must be more than 0" });
    }

    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      { title, amount: Number(amount), category, date, note },
      { new: true, runValidators: true }
    );

    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json(updatedExpense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}

// DELETE /api/expenses/:id
async function deleteExpense(req, res) {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

    if (!deletedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ message: "Could not delete expense" });
  }
}

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};
