import { body } from "express-validator";

export const registerValidation = [
  // TODO: completar las validaciones para el registro
  body("username")
    .isString()
    .isLength({ min: 3, max: 20 })
    .withMessage("El nombre de usuario es obligatorio y debe tener entre 3 y 20 caracteres"),
  body("email").isEmail().withMessage("El email es obligatorio y debe ser válido"),
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("La contraseña es obligatoria y debe tener al menos 6 caracteres"),
  body("profile").isObject().withMessage("El perfil es obligatorio y debe ser un objeto"),
  body("profile.first_name")
    .isString()   
];

export const loginValidation = [
  // TODO: completar las validaciones para el login
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("La contraseña es obligatoria y debe tener al menos 6 caracteres"),
];
[
  body("username")
    .optional() 
    .isString()
    .isLength({ min: 3, max: 20 })
    .withMessage("El nombre de usuario debe tener entre 3 y 20 caracteres"),
  body("email")
    .optional() 
    .isEmail()
    .withMessage("El email debe ser válido"),
];

