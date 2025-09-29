import { body } from "express-validator";
import { AssetModel } from "../../models/mongoose/asset.model.js";

export const createAssetValidation = [
  // TODO: completar las validaciones para crear un recurso
  body("name")
    .isString()
    .isLength({ min: 3, max: 100 })
    .withMessage("El nombre es obligatorio y debe tener entre 3 y 100 caracteres"),
  body("description")
    .optional() 
    .isString()
    .isLength({ max: 500 })
    .withMessage("La descripción debe tener máximo 500 caracteres"),
  body("brand")
    .isString()
    .isLength({ min: 2, max: 100 })
    .withMessage("La marca es obligatoria y debe tener entre 2 y 100 caracteres"),
  body("model")
    .isString()
    .isLength({ min: 2, max: 100 })
    .withMessage("El modelo es obligatorio y debe tener entre 2 y 100 caracteres"),
  body("acquisitionDate")
    .isISO8601()
    .toDate()
    .withMessage("La fecha de adquisición es obligatoria y debe ser una fecha válida"),
  body("acquisitionValue")

]

    