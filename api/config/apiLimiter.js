import rateLimit from "express-rate-limit";
import ms from "ms";

const apiLimiter = rateLimit({
  windowMs: ms(process.env.RATE_LIMIT_WINDOW || "15m"),
  max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100,
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export default apiLimiter;
