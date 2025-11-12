import Joi from "joi";

export const signupValidation = {
  body: Joi.object({
    fullName: Joi.string().min(3).max(75).required(),
    studentPhoneNum: Joi.string().required(),
    parentPhoneNum: Joi.string().invalid(Joi.ref("studentPhoneNum")).required(),
    password: Joi.string().min(8).required(),
    governorate: Joi.string().required(),
    stage: Joi.string().valid("Preparatory", "Secondary").required(),
    grade: Joi.string().required(),
  }),
};

export const loginValidation = {
  body: Joi.object({
    studentPhoneNum: Joi.string().required(),
    password: Joi.string().min(8).required(),
  }),
};

export const changePasswordValidation = {
  body: Joi.object({
    studentPhoneNum: Joi.string().required(),
    newPassword: Joi.string().min(8).required(),
  }),
};

export const logoutValidation = {
  body: Joi.object({}).optional()
};


export const blockUserValidation = {
  body: Joi.object({
    studentPhoneNum: Joi.string().required() 
  })
};

export const unblockUserValidation = {
  body: Joi.object({
    studentPhoneNum: Joi.string().required() 
  })
};

export const changeRoleValidation = {
  body: Joi.object({
    studentPhoneNum: Joi.string().required(),
    role: Joi.string()
      .valid("Student", "Teacher", "superAdmin")
      .required()
  })
};