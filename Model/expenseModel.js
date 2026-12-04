const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    expense_name: {
        type: String,
        required: true
    },

    expense_type: {
        type: String,
        required: true
    },

    expense_description: {
        type: String,
        required: true
    },

    expense_price: {
        type: Number,
        required: true
    },

    expense_payment_type: {
        type: String,
        required: true
    }
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;