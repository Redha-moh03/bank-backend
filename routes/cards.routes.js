const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const cardController = require('../controllers/card.controller')

router.get('/', verifyToken, cardController.userCards)
router.post('/credit', standardLimiter, verifyToken, cardController.createCredit)

module.exports = router;
