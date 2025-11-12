import mongoose from "mongoose";

// Enums
export const roleEnum = {
  student: "Student",
  teacher: "Teacher",
  superAdmin: "superAdmin",
};

export const userStatusEnum = {
  active: "active",
  blocked: "blocked",
};

// Governorates 
export const governorateEnum = [
  "Cairo",
  "Giza",
  "Alexandria",
  "Dakahlia",
  "Sharqia",
  "Gharbia",
  "Qalyubia",
  "Minya",
  "Asyut",
  "Sohag",
  "Other",
];

// Stages
export const stageEnum = {
  preparatory: "Preparatory", 
  secondary: "Secondary",    
};

// Grades
export const gradeEnum = {
  preparatory: ["Prep-1", "Prep-2", "Prep-3"],
  secondary: ["Sec-1", "Sec-2", "Sec-3"],
};

const UserSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      minLength: 3,
      maxLength: 75,
    },

    studentPhoneNum: {
      type: String,
      required: true,
      trim: true,
    },

    parentPhoneNum: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (v) {
          return v !== this.studentPhoneNum;
        },
        message: "Parent phone number must be different from student phone number",
      },
    },

    password: {
      type: String,
      required: true,
      minLength: 8,
    },

    status: {
      type: String,
      enum: Object.values(userStatusEnum),
      default: userStatusEnum.active,
    },

    role: {
      type: String,
      enum: Object.values(roleEnum),
      default: roleEnum.student,
    },

    
    governorate: {
      type: String,
      required: true,
      enum: governorateEnum,
    },

    
    stage: {
      type: String,
      required: true,
      enum: Object.values(stageEnum),
    },

    
    grade: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          if (this.stage === stageEnum.preparatory) {
            return gradeEnum.preparatory.includes(value);
          }
          if (this.stage === stageEnum.secondary) {
            return gradeEnum.secondary.includes(value);
          }
          return false;
        },
        message: "Invalid grade for selected stage",
      },
    },
  },
  {
    timestamps: true,
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  }
);

export const UserModel = mongoose.model("User", UserSchema);
