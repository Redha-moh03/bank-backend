const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const { standardLimiter } = require('../middleware/rateLimiters')
const cardController = require('../controllers/card.controller')
const validateObjectId = require('../middleware/validateObjectId')

router.get('/', verifyToken, cardController.userCards)

router.post('/credit', standardLimiter, verifyToken, cardController.createCredit)

router.post('/debit', standardLimiter, verifyToken, cardController.createDebit)

router.delete('/:cardId', standardLimiter, verifyToken, validateObjectId, cardController.deleteCard)


module.exports = router;
