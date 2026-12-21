const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const transferController = require('../controllers/transfer.controller')
const { isAdmin } = require('../middleware/userRoles')

router.post('/checkings', standardLimiter, verifyToken, transferController.transferMoney)
router.post('/savings', standardLimiter, verifyToken, transferController.transferMoneyFromSavings)
router.get('/', verifyToken, transferController.getOneUserTransations)
router.get('/admin', verifyToken, isAdmin, transferController.getAllUserTransations)
module.exports = router;