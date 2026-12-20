const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const transferController = require('../controllers/transfer.controller')
router.post('/', standardLimiter, verifyToken, transferController.transferMoney)

module.exports = router;