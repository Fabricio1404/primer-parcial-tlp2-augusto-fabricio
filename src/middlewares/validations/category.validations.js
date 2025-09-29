export const createCategoryValidation = [
  // TODO: completar las validaciones para crear una categoria
  body("name")
    .isString()
    .isLength({ min: 3, max: 100 }) 
    .withMessage("El nombre es obligatorio y debe tener entre 3 y 100 caracteres"),
  body("description")
    .optional()
    .isString()
    .isLength({ max: 500 })
    .withMessage("La descripción debe tener como máximo 500 caracteres"),
];

import { body } from "express-validator";

