const router = require("express").Router();
const verifyToken = require("../middleware/verifyToken");
const validateObjectId = require("../middleware/validateObjectId")
const { standardLimiter } = require('../middleware/rateLimiters')
const { isAdmin } = require('../middleware/userRoles')
const {
    getAllTransations,
    signUp,
    createChecking,
    createSavings,
    getAllUsers,
    getUserDetails,
    deleteChecking,
    deleteSavings,
    addMoney,
    sumCheckings,
    sumSavings,
    suspendUser,
    createCard,
    getAllCards,
    updateCardStatus,
    creditStats,
    createPrize,
    getPrizes,
    drawPrize
} = require("../controllers/admin.controller")


router.get('/stat/checking', verifyToken, isAdmin, sumCheckings)
router.get('/stat/savings', verifyToken, isAdmin, sumSavings)
router.put('/transfer', verifyToken, isAdmin, addMoney)
router.get('/transfer', verifyToken, isAdmin, getAllTransations)
router.post('/user', verifyToken, isAdmin, signUp)
router.post('/checking/:userId', validateObjectId, verifyToken, isAdmin, createChecking)
router.post('/savings/:userId', validateObjectId, verifyToken, isAdmin, createSavings)
router.get('/user', verifyToken, isAdmin, getAllUsers)
router.get('/user/:userId', validateObjectId, verifyToken, isAdmin, getUserDetails)
router.delete('/checking/:userId', validateObjectId, verifyToken, isAdmin, deleteChecking)
router.delete('/savings/:userId', validateObjectId, verifyToken, isAdmin, deleteSavings)
router.put('/user/:userId/suspend', validateObjectId, verifyToken, isAdmin, suspendUser)
router.post('/card/:userId', validateObjectId, verifyToken, isAdmin, createCard)
router.get('/card', verifyToken, isAdmin, getAllCards)
router.put('/card/:cardId/status', validateObjectId, verifyToken, isAdmin, updateCardStatus)
router.get('/stat/credit', verifyToken, isAdmin, creditStats)
router.post('/prize', verifyToken, isAdmin, createPrize)
router.get('/prize', verifyToken, isAdmin, getPrizes)
router.put('/prize/:prizeId/draw', validateObjectId, verifyToken, isAdmin, drawPrize)

module.exports = router;