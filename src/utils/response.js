// AsyncHandler
export const AsyncHandler = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      const cause = typeof error.cause === "number" ? error.cause : 500;
      const err = new Error(error.message || "Internal server error");
      err.cause = cause;
      next(err);
    }
  };
};

// Success response
export const successResponse = ({ res, message = "Done", status = 200, data = {} }) => {
  return res.status(status).json({
    message,
    data,
  });
};

// Global Error Handling
export const globalErrorHandling = (error, req, res, next) => {
  return res.status(error.cause || 500).json({
    err_message: error.message || "Internal server error",
  });
};
