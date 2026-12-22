const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const prizeController = require('../controllers/prize.controller')

router.get('/', verifyToken, prizeController.getPrizes)

module.exports = router;
