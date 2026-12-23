const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const authController = require('../controllers/auth.controller')
const { authLimiter } = require('../middleware/rateLimiters')

router.post("/sign-up", authLimiter, authController.signUp);

router.post("/sign-in", authLimiter, authController.signIn);

router.get("/me", verifyToken, authController.verifyUser);

router.put("/password", authLimiter, verifyToken, authController.changePassword);

router.put("/email", authLimiter, verifyToken, authController.changeEmail);

module.exports = router;