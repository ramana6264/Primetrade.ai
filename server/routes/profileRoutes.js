const express = require('express');
const { body } = require('express-validator');

const { getProfile, updateProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateMiddleware');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.get('/', protect, asyncHandler(getProfile));

router.put(
  '/',
  [
    protect,
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('bio').optional().isString().withMessage('Bio must be a string'),
    validateRequest,
  ],
  asyncHandler(updateProfile)
);

module.exports = router;
