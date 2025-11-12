import { AsyncHandler } from "../../utils/response.js";
import { successResponse } from "../../utils/response.js";
import { UserModel } from "../../DB/models/user.model.js";



export const getProfile = AsyncHandler(async (req, res, next) => {
  const user = await UserModel.findById(req.user._id).select(
    "fullName studentPhoneNum parentPhoneNum governorate stage grade");

  return successResponse({
    res,
    status: 200,
    message: "Profile fetched successfully",
    data: { 
      fullName: user.fullName,
      studentPhoneNum: user.studentPhoneNum,
      parentPhoneNum: user.parentPhoneNum,
      governorate: user.governorate,
      stage: user.stage,
      grade: user.grade
    }
  });
});


export const updateProfile = AsyncHandler(async (req, res, next) => {

  const updateData = req.body;

  const updatedUser = await UserModel.findByIdAndUpdate(
    req.user._id,
    updateData,
    { new: true }
  ).select("fullName studentPhoneNum parentPhoneNum governorate stage grade");

  return successResponse({
    res,
    status: 200,
    message: "Profile updated successfully",
    data: updatedUser
  });
});

export const getAllUsers = AsyncHandler(async (req, res, next) => {
  const users = await UserModel.find().select(
    "fullName studentPhoneNum parentPhoneNum governorate stage grade role status"
  );

  return successResponse({
    res,
    status: 200,
    message: "Users fetched successfully",
    data: users
  });
});
