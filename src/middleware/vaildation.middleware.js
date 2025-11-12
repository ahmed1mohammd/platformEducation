

export const validation = (schema) => {
  return (req, res, next) => {
    const validationKeys = ["body", "params", "query", "headers"];

    let errors = [];

    for (const key of validationKeys) {
      if (schema[key]) {
        const result = schema[key].validate(req[key], { abortEarly: false });
        if (result.error) {
          errors.push(...result.error.details.map((d) => d.message));
        }
      }
    }

    if (errors.length > 0) {
      return next(new Error(errors.join(" , "), { cause: 400 }));
    }

    next();
  };
};