import { create, findOne ,updateOne} from "../../DB/db.service.js";
import { UserModel } from "../../DB/models/user.model.js";
import { AsyncHandler ,successResponse } from "../../utils/response.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../../utils/security.js/token.security.js";
import { BlacklistTokenModel } from "../../DB/models/token.model.js";
import useragent from "useragent";
import { SessionModel } from "../../DB/models/session.model.js";


export const signup = AsyncHandler( async (req , res , next)=>{
    const { fullName ,  studentPhoneNum, parentPhoneNum, governorate, stage, grade ,password}= req.body;
    if (await findOne({
        model:UserModel,
        filter:{studentPhoneNum}
    })) {
        return next(new Error("Student Phone Num already exists", { cause: 409 }));
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await create({
        model:UserModel,
        data:{ fullName ,  studentPhoneNum, parentPhoneNum, governorate, stage, grade ,password: hashedPassword,}
    })
     return successResponse({ res, status: 201,message: "Signup successfully", data: { user } });
})

export const login = AsyncHandler(async (req, res, next) => {
  const { studentPhoneNum, password } = req.body;

  const user = await findOne({
    model: UserModel,
    filter: { studentPhoneNum },
  });

  if (!user) return next(new Error("Invalid phone or password", { cause: 401 }));

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return next(new Error("Invalid phone or password", { cause: 401 }));

  
  const agent = useragent.parse(req.headers["user-agent"]);
  const deviceFingerprint = `${agent.os.toString()} - ${agent.toAgent()}`; 
  const token = generateToken({
    payload: { _id: user._id, role: user.role },
    options: { expiresIn: "1d" },
  });


  const existingSession = await SessionModel.findOne({
    userId: user._id,
    deviceFingerprint
  });

  if (!existingSession) {
    await SessionModel.create({
      userId: user._id,
      token,
      deviceFingerprint,
      deviceInfo: agent.toString()
    });
  }


  const uniqueDevices = await SessionModel.countDocuments({ userId: user._id });

  if (uniqueDevices > 2) {
    await UserModel.findByIdAndUpdate(user._id, { status: "blocked" });
    return next(new Error("Account blocked: logged in from more than 2 devices", { cause: 403 }));
  }

  return successResponse({
    res,
    status: 200,
    message: "Login Successfully",
    data: { user, token }
  });
});
export const changePassword = AsyncHandler(async (req, res, next) => {
  const { studentPhoneNum, newPassword } = req.body;
  const user = await findOne({
    model: UserModel,
    filter: { studentPhoneNum },
  });
  if (!user) {
    return next(new Error("Student not found", { cause: 404 }));
  }
  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await updateOne({
    model: UserModel,
    filter: { studentPhoneNum },
    data: { password: hashedPassword },
  });
  return successResponse({
    res,
    status: 200,
    message: "Password updated successfully",
    data: { user },
  });
});

export const logout = AsyncHandler(async (req, res, next) => {
  const token = req.headers.authorization.split(" ")[1];

  await BlacklistTokenModel.create({
    token,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
  });

  return successResponse({
    res,
    status: 200,
    message: "Logout Successfully",
    data: {}
  });
});

export const blockUser = AsyncHandler(async (req, res, next) => {
  const { studentPhoneNum } = req.body;

  const user = await findOne({
    model: UserModel,
    filter: { studentPhoneNum }
  });

  if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  }

  if (user.status === "blocked") {
    return next(new Error("User is already blocked", { cause: 400 }));
  }

  await updateOne({
    model: UserModel,
    filter: { studentPhoneNum },
    data: { status: "blocked" }
  });

  return successResponse({
    res,
    status: 200,
    message: "User blocked successfully",
    data: {}
  });
});

export const unblockUser = AsyncHandler(async (req, res, next) => {
  const { studentPhoneNum } = req.body;

  const user = await findOne({
    model: UserModel,
    filter: { studentPhoneNum }
  });

  if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  }

  if (user.status === "active") {
    return next(new Error("User is already active", { cause: 400 }));
  }

  await updateOne({
    model: UserModel,
    filter: { studentPhoneNum },
    data: { status: "active" }
  });

  return successResponse({
    res,
    status: 200,
    message: "User unblocked successfully",
    data: {}
  });
});

export const changeRole = AsyncHandler(async (req, res, next) => {
  const { studentPhoneNum, role } = req.body;

  const user = await findOne({
    model: UserModel,
    filter: { studentPhoneNum }
  });

  if (!user) {
    return next(new Error("User not found", { cause: 404 }));
  }

  if (user.role === role) {
    return next(new Error(`User already has the role: ${role}`, { cause: 400 }));
  }

  await updateOne({
    model: UserModel,
    filter: { studentPhoneNum },
    data: { role }
  });

  return successResponse({
    res,
    status: 200,
    message: "Role updated successfully",
    data: { studentPhoneNum, newRole: role }
  });
});
