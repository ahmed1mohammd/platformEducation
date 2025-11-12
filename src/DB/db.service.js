import { UserModel } from "./models/user.model.js";

/**
 * Find One
 */
export const findOne = async ({
  model,
  filter = {},
  select = "",
  populate = [],
  options = {}
} = {}) => {
  return await model
    .findOne(filter, null, options)
    .select(select)
    .populate(populate);
};

/**
 * Find By ID
 */
export const findById = async ({
  model,
  id,
  select = "",
  populate = [],
  options = {}
} = {}) => {
  return await model
    .findById(id, null, options)
    .select(select)
    .populate(populate);
};

/**
 * Create Document
 */
export const create = async ({ model, data, options = {} }) => {
  return await model.create([data], options) // array to allow transactions
    .then(res => res[0]);
};

/**
 * Update One
 */
export const updateOne = async ({
  model,
  filter = {},
  data = {},
  options = { new: false }
} = {}) => {
  return await model.updateOne(filter, data, options);
};

/**
 * Update User Password
 */
export const updateUserPasswordById = async (userId, hashedPassword) => {
  return await UserModel.findByIdAndUpdate(
    userId,
    { password: hashedPassword, $inc: { __v: 1 } },
    { new: true }
  );
};

/**
 * Find One And Update
 */
export const findOneAndUpdate = async ({
  model,
  filter = {},
  data = {},
  select = "",
  Options = { validateBeforeSave: true, new: true },
  populate = []
} = {}) => {
  return await model
    .findOneAndUpdate(filter, { ...data, $inc: { __v: 1 } }, Options)
    .select(select)
    .populate(populate);
};

/**
 * Delete One
 */
export const deleteOne = async ({ model, filter = {}, options = {} } = {}) => {
  return await model.deleteOne(filter, options);
};
