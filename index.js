import fs from "fs";
import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

const getExpensesFromJsonFile = () => {
  const rawDataFromJson = fs.readFileSync("expenses.json", "utf-8");
  const expenses = JSON.parse(rawDataFromJson);
  return expenses;
};

app.get("/expenses", (req, res) => {
  const expenses = getExpensesFromJsonFile();
  return res.json(expenses);
});

app.get("/expenses/:id", (req, res) => {
  const id = Number(req.params.id);
  const expenses = getExpensesFromJsonFile();

  const foundOne = expenses.find((expense) => expense.id === id);

  if (!foundOne) {
    return res.status(404).json({ message: "Зардал олдсонгүй" });
  }

  return res.json(foundOne);
});

app.post("/expenses", (req, res) => {
  const newExpenseData = req.body;
  const expenses = getExpensesFromJsonFile();

  const newId = expenses.length > 0 ? expenses[expenses.length - 1].id + 1 : 1;

  expenses.push({ ...newExpenseData, id: newId });

  fs.writeFileSync("expenses.json", JSON.stringify(expenses, null, 2));

  return res.status(201).json(expenses);
});

app.delete("/expenses/:id", (req, res) => {
  const deleteId = Number(req.params.id);
  const expenses = getExpensesFromJsonFile();

  const remainings = expenses.filter((expense) => expense.id !== deleteId);

  fs.writeFileSync("expenses.json", JSON.stringify(remainings, null, 2));
  return res.json(remainings);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server: http://localhost:${PORT}`);
});
