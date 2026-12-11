const express = require("express");
const { body } = require("express-validator");
const { register, login } = require("../controllers/authController");
const requireAuth = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/register",
  [
    body("email")
      .isString().withMessage("Valid email required").bail()
      .trim()
      .isEmail().withMessage("Valid email required"),
    body("password")
      .isString().withMessage("Password must be a string").bail()
      .isLength({ min: 6, max: 72 }).withMessage("Password must be between 6 and 72 characters"),
  ],
  register
);

router.post(
  "/login",
  [
    body("email")
      .isString().withMessage("Valid email required").bail()
      .trim()
      .isEmail().withMessage("Valid email required"),
    body("password")
      .isString().withMessage("Password required"),
  ],
  login
);

router.get("/profile", requireAuth, (req, res) => {
  res.json({ message: "Protected route accessed", user: req.user });
});

module.exports = router;
