let express = require("express");
const router = express.Router();

let expenseController = require("../Controller/expenseController");


router.get("/", expenseController.getExpense);

router.post("/", expenseController.addExpense);

router.put("/:id", expenseController.updateExpense);

router.delete("/:id", expenseController.deleteExpense);

module.exports = router;