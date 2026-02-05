import { Router } from "express";
import Task from "../models/Task.js";
import { auth } from "../middleware/auth.js";
import { taskCreateSchema, taskUpdateSchema } from "../utils/validators.js";

const router = Router();

router.get("/tasks", auth, async (req, res) => {
  const q = String(req.query.q || "").trim();
  const status = String(req.query.status || "").trim();
  const priority = String(req.query.priority || "").trim();

  const filter = { userId: req.user.id };
  if (q) filter.title = { $regex: q, $options: "i" };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const items = await Task.find(filter).sort({ createdAt: -1 });
  res.json({ items });
});

router.get("/tasks/:id", auth, async (req, res) => {
  const item = await Task.findOne({ _id: req.params.id, userId: req.user.id });
  if (!item) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Task not found" } });
  res.json({ item });
});

router.post("/tasks", auth, async (req, res, next) => {
  try {
    const data = taskCreateSchema.parse(req.body);
    const item = await Task.create({ ...data, userId: req.user.id });
    res.status(201).json({ item });
  } catch (e) { next(e); }
});

router.put("/tasks/:id", auth, async (req, res, next) => {
  try {
    const data = taskUpdateSchema.parse(req.body);
    const item = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      data,
      { new: true }
    );
    if (!item) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Task not found" } });
    res.json({ item });
  } catch (e) { next(e); }
});

router.delete("/tasks/:id", auth, async (req, res) => {
  const item = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!item) return res.status(404).json({ error: { code: "NOT_FOUND", message: "Task not found" } });
  res.json({ ok: true });
});

export default router;
