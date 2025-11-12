import Joi from "joi";

export const updateProfileValidation = {
  body: Joi.object({
    fullName: Joi.string().min(3).max(75).optional(),
    studentPhoneNum: Joi.string().optional(),
    parentPhoneNum: Joi.string().optional(),
    governorate: Joi.string().optional(),
    stage: Joi.string().optional(),
    grade: Joi.string().optional()
  }).min(1)  
};
