const Expense = require("../Expense");

// =========================
// CREATE EXPENSE
// =========================

const createExpense = async (req, res) => {
    try {

        const {
            amount,
            description,
            category,
            date
        } = req.body;

        const expense = await Expense.create({
            amount,
            description,
            category,
            date
        });

        res.status(201).json({
            message: "Expense created successfully",
            expense
        });

    } catch (error) {

        console.log("CREATE ERROR:", error);

        res.status(500).json({
            message: "Failed to create expense",
            error: error.message
        });
    }
};


// =========================
// GET ALL EXPENSES
// =========================

const getExpenses = async (req, res) => {
    try {

        const expenses = await Expense.findAll({
            order: [["id", "DESC"]]
        });

        res.status(200).json(expenses);

    } catch (error) {

        console.log("GET ERROR:", error);

        res.status(500).json({
            message: "Failed to fetch expenses",
            error: error.message
        });
    }
};


// =========================
// DELETE EXPENSE
// =========================

const deleteExpense = async (req, res) => {
    try {

        const { id } = req.params;

        const deleted = await Expense.destroy({
            where: {
                id: id
            }
        });

        if (!deleted) {

            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {

        console.log("DELETE ERROR:", error);

        res.status(500).json({
            message: "Failed to delete expense",
            error: error.message
        });
    }
};


// =========================
// UPDATE EXPENSE
// =========================

const updateExpense = async (req, res) => {
    try {

        const { id } = req.params;

        const {
            amount,
            description,
            category,
            date
        } = req.body;

        const [updated] = await Expense.update(
            {
                amount,
                description,
                category,
                date
            },
            {
                where: {
                    id: id
                }
            }
        );

        if (!updated) {

            return res.status(404).json({
                message: "Expense not found"
            });
        }

        const expense = await Expense.findByPk(id);

        res.status(200).json({
            message: "Expense updated successfully",
            expense
        });

    } catch (error) {

        console.log("UPDATE ERROR:", error);

        res.status(500).json({
            message: "Failed to update expense",
            error: error.message
        });
    }
};


// =========================
// EXPORT
// =========================

module.exports = {
    createExpense,
    getExpenses,
    deleteExpense,
    updateExpense
};