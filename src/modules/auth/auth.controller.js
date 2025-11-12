import { Router } from "express";
import * as authservice from "./auth.service.js";
import * as authValidation from "./auth.validation.js";
import { validation } from "../../middleware/vaildation.middleware.js";
import { authentication, authorization } from "../../middleware/auth.middleware.js";

const router = Router();

router.post("/signup",
  validation(authValidation.signupValidation),
  authservice.signup
);

router.post("/login",
  validation(authValidation.loginValidation),
  authservice.login
);

router.post("/change-password",
  authentication,
  authorization(["superAdmin", "Teacher"]),
  validation(authValidation.changePasswordValidation),
  authservice.changePassword
);

router.post("/logout",
  authentication,
  authservice.logout
);

router.patch(
  "/block-user",
  authentication,
  authorization(["superAdmin"]),
  validation(authValidation.blockUserValidation),
  authservice.blockUser
);

router.patch(
  "/unblock-user",
  authentication,
  authorization(["superAdmin"]),
  validation(authValidation.unblockUserValidation),
  authservice.unblockUser
);


router.patch(
  "/change-role",
  authentication,
  authorization(["superAdmin"]),
  validation(authValidation.changeRoleValidation),
  authservice.changeRole
);




export default router;
