const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const checkingController = require('../controllers/checking.controller')

router.post('/', standardLimiter, verifyToken, checkingController.createChecking)

module.exports = router;
