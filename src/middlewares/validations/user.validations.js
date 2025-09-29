import { body } from "express-validator";
import { UserModel } from "../../models/mongoose/user.model.js";


export const createUserValidation = [
  // TODO: completar las validaciones para crear un usuario
  body("username")
    .isString()
    .isLength({ min: 3, max: 20 }) 
    .withMessage("El nombre de usuario es obligatorio y debe tener entre 3 y 20 caracteres"),
  body("email")
    .isEmail()
    .withMessage("El email es obligatorio y debe ser válido"),
  body("password")
    .isString()
    .isLength({ min: 6 })
    .withMessage("La contraseña es obligatoria y debe tener al menos 6 caracteres"),
  body("role")
    .isIn(["admin", "responsible", "user"])
    .withMessage("El rol es obligatorio y debe ser 'admin', 'responsible' o 'user'"),
  body("profile").isObject().withMessage("El perfil es obligatorio y debe ser un objeto"),
  body("profile.first_name")
    .isString()
    .isLength({ min: 1, max: 50 })
    .withMessage("El nombre es obligatorio y debe tener entre 1 y 50 caracteres"),
  body("profile.last_name")
    .isString()
    .isLength({ min: 1, max: 50 })
    .withMessage("El apellido es obligatorio y debe tener entre 1 y 50 caracteres"),
  body("profile.phone")
    .optional()
    .isString()
    .isLength({ min: 7, max: 20 })
    .withMessage("El teléfono debe tener entre 7 y 20 caracteres"),
  body("profile.employee_number")
    .isString()
    .isLength({ min: 1, max: 20 })
    .withMessage("El número de empleado es obligatorio y debe tener entre 1 y 20 caracteres")
    .custom(async (value) => {
      const existingUser = await UserModel.findOne({ employee_number: value });
      if (existingUser) {
        throw new Error("El número de empleado ya existe");
      }

      return true;
    }),
];
 