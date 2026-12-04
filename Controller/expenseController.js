const Expense = require("../Model/expenseModel");


// Post
const addExpense = async (req, res) => {
    try {

        const expense = new Expense(req.body);

        const result = await expense.save();

        res.status(201).json({
            message: "Expense added successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Get all
const getExpenses = async (req, res) => {
    try {

        const result = await Expense.find();

        res.status(200).json({
            message: "Expenses fetched successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Get by id
const getExpenseById = async (req, res) => {
    try {

        const result = await Expense.find({
            _id: req.params.id
        });

        if (result.length === 0) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense fetched successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Update
const updateExpense = async (req, res) => {
    try {

        const result = await Expense.findOneAndUpdate(
            {
                _id: req.params.id
            },
            req.body,
            {
                new: true
            }
        );

        if (!result) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Delete by id
const deleteExpenseById = async (req, res) => {
    try {

        const result = await Expense.findOneAndDelete({
            _id: req.params.id
        });

        if (!result) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// Delete all
const deleteExpenses = async (req, res) => {
    try {

        const result = await Expense.deleteMany();

        res.status(200).json({
            message: "All expenses deleted successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


module.exports = {
    addExpense,
    getExpenses,
    getExpenseById,
    updateExpense,
    deleteExpenseById,
    deleteExpenses
};