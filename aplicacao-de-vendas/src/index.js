import soma from "@<USER_OR_ORG>/calculadora";
import express from "express";

const app = express();

app.get("/soma", (req, res) => {
  const { a, b } = req.query;
  res.json({ resultado: soma(a, b) });
});

app.listen(3000, () => console.log(`API on 3000`));
