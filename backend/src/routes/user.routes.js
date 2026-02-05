import { Router } from "express";
import User from "../models/User.js";
import { auth } from "../middleware/auth.js";
import { updateProfileSchema } from "../utils/validators.js";

const router = Router();

router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id).select("name email createdAt");
  res.json({ user });
});

router.put("/me", auth, async (req, res, next) => {
  try {
    const data = updateProfileSchema.parse(req.body);
    if (data.email) {
      const exists = await User.findOne({ email: data.email, _id: { $ne: req.user.id } });
      if (exists) return res.status(409).json({ error: { code: "EMAIL_EXISTS", message: "Email already in use" } });
    }
    const user = await User.findByIdAndUpdate(req.user.id, data, { new: true }).select("name email createdAt");
    res.json({ user });
  } catch (e) { next(e); }
});

export default router;
