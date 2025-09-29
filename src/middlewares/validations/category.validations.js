import { body } from "express-validator";
import { CategoryModel } from "../../models/mongoose/category.model";

export const createCategoryValidation = [
  // TODO: completar las validaciones para crear una categoria
  body("name")
    .isString()
    .isLength({ min: 3, max: 100 })
    .withMessage("El nombre es obligatorio y debe tener entre 3 y 100 caracteres")
    .custom(async (value) => {
      const existingCategory = await CategoryModel.findOne({ name: value });
      if (existingCategory) {
        throw new Error("El nombre de la categoría ya existe");
      }
      return true;
    }),
  body("description")
    .optional()
    .isString()
    .isLength({ max: 500 })
    .withMessage("La descripción debe tener máximo 500 caracteres"),
];
export const updateCategoryValidation = [

  body("name")
    .optional()
    .isString()
    .isLength({ min: 3, max: 100 })
    .withMessage("El nombre debe tener entre 3 y 100 caracteres")
    .custom(async (value, { req }) => {
      const existingCategory = await CategoryModel.find
];
