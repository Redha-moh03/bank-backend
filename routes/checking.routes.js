const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const checkingController = require('../controllers/checking.controller')
const { isAdmin } = require('../middleware/userRoles')


router.post('/', standardLimiter, verifyToken, checkingController.createChecking)
router.get('/', verifyToken, isAdmin, checkingController.getAll)
router.delete('/', verifyToken, checkingController.deleteAccount)
router.get('/details', verifyToken, checkingController.getOne)

module.exports = router;
