import { Router } from "express";
import { authentication,authorization } from "../../middleware/auth.middleware.js";
import * as userService from "./user.service.js";
import * as userValidation from "./user.validation.js";
import { validation } from "../../middleware/vaildation.middleware.js";

const router = Router();


router.get(
  "/profile",
  authentication,
  userService.getProfile
);


router.patch(
  "/update-profile",
  authentication,
  validation(userValidation.updateProfileValidation),
  userService.updateProfile
);

router.get(
  "/all-users",
  authentication,
  authorization(["superAdmin", "Teacher"]),
  userService.getAllUsers
);


export default router;
