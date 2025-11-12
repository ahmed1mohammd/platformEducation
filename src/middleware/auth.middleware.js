import { AsyncHandler } from "../utils/response.js";
import { decodedToken } from "../utils/security.js/token.security.js";
import { BlacklistTokenModel } from "../DB/models/token.model.js";

export const authentication = AsyncHandler(async (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return next(new Error("Authorization token is required", { cause: 401 }));
  }

  const result = await decodedToken({ authorization: token, next });


  if (!result) return;

  req.user = result.user;
  req.decoded = result.decoded;

  const exist = await BlacklistTokenModel.findOne({ token });

if (exist) {
  return next(new Error("This token is logged out", { cause: 401 }));
}

if (req.user.status === "blocked") {
  return next(new Error("Your account has been blocked due to multiple device logins.", { cause: 403 }));
}



  return next();
});

export const authorization = (accessRoles = []) => {
  return AsyncHandler(async (req, res, next) => {
    if (!req.user || !req.user.role) {
      return next(new Error("Unauthenticated account", { cause: 401 }));
    }

    if (!accessRoles.includes(req.user.role)) {
      return next(new Error("Not authorized account", { cause: 403 }));
    }

    return next();
  });
};
