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
    sumSavings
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


module.exports = router;