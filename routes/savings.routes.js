const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const { isAdmin } = require('../middleware/userRoles')
const savingsController = require('../controllers/savings.controller')

router.post('/', standardLimiter, verifyToken, savingsController.createSavings)
router.get('/', verifyToken, isAdmin, savingsController.getAll)
router.delete('/', verifyToken, savingsController.deleteAccount)
router.get('/details', verifyToken, savingsController.getOne)

module.exports = router;