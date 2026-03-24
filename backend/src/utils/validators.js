import { body, validationResult } from "express-validator";

// Validation middleware
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array(),
    });
  }
  next();
};

// Login validation rules
export const loginValidation = [
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Property validation rules
export const propertyValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("types")
    .custom((value) => {
      // Accept JSON string (from FormData) or array
      if (typeof value === "string") {
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed) && parsed.length > 0;
        } catch {
          return false;
        }
      }
      return Array.isArray(value) && value.length > 0;
    })
    .withMessage("At least one property type is required"),
  body("address").trim().notEmpty().withMessage("Address is required"),
  body("price").trim().notEmpty().withMessage("Price is required"),
];

// Service validation rules
export const serviceValidation = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("description").trim().notEmpty().withMessage("Description is required"),
];

// Team member validation rules
export const teamValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("role").trim().notEmpty().withMessage("Role is required"),
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("mobile").optional().trim(),
  body("industry_experience").optional().trim(),
  body("description").optional().trim(),
  body("action").customSanitizer((value) => {
    return value === "true" || value === true;
  }),
];

// Inquiry validation rules
export const inquiryValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please provide a valid email"),
  body("phone").trim().notEmpty().withMessage("Phone is required"),
  body("message").trim().notEmpty().withMessage("Message is required"),
];
