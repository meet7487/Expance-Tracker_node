const express = require("express");

const {
    addExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpenseById,
    deleteExpenses
} = require("../Controller/expenseController");

const router = express.Router();

router.post("/Add", addExpense);

router.get("/List", getExpenses);

router.get("/GetById/:id", getExpenseById);

router.put("/Edit/:id", updateExpense);

router.delete("/Delete", deleteExpenses);

router.delete("/DeleteById/:id", deleteExpenseById);

module.exports = router;