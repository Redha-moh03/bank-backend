const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const transferController = require('../controllers/transfer.controller')
const { isAdmin } = require('../middleware/userRoles')

router.post('/', standardLimiter, verifyToken, transferController.transferMoney)
router.get('/', verifyToken, transferController.getOneUserTransations)
router.get('/admin', verifyToken, isAdmin, transferController.getAllUserTransations)
module.exports = router;