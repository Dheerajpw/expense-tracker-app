const express = require("express");

const {
    createExpense,
    getExpenses,
    deleteExpense,
    updateExpense
} = require("../controllers/expenseController");

const router = express.Router();


// CREATE
router.post("/", createExpense);


// GET ALL
router.get("/", getExpenses);


// DELETE
router.delete("/:id", deleteExpense);


// UPDATE
router.put("/:id", updateExpense);


module.exports = router;