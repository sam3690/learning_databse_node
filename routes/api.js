import express from "express";

const router = express.Router();

router.get("/users", (req, res) => {
  res.json({ message: "User route works (ESM)!" });
});

router.get("/places", (req, res) => {
  res.json({ message: "Place route works (ESM)!" });
});

export default router;
