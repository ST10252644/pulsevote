const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

const router = express.Router();

// Email validator - validates and normalizes email
const emailValidator = body('email')
  .isEmail().withMessage('Email must be valid')
  .normalizeEmail();

// Password validator for registration - checks strength requirements
const passwordValidator = body('password')
  .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
  .matches(/[A-Za-z]/).withMessage('Password must include a letter')
  .matches(/\d/).withMessage('Password must include a number')
  .trim()
  .escape();

// Name validator
const nameValidator = body('name')
  .notEmpty().withMessage('Name is required')
  .isLength({ min: 2 }).withMessage('Name must be at least 2 characters')
  .trim()
  .escape();

// Routes with validation middleware
router.post('/register', [
  nameValidator,
  emailValidator,
  passwordValidator
], register);

router.post('/login', [
  emailValidator,
  body('password').notEmpty().withMessage('Password is required').trim().escape()
], login);

module.exports = router;
