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
} = require("../controllers/admin.controller")

router.post('/user', verifyToken, isAdmin, signUp)
router.post('/checking/:userId', validateObjectId, verifyToken, isAdmin, createChecking)
router.post('/savings/:userId', validateObjectId, verifyToken, isAdmin, createSavings)
router.get('/user', verifyToken, isAdmin, getAllUsers)
router.get('/user/:userId', validateObjectId, verifyToken, isAdmin, getUserDetails)
router.delete('/checking/:userId', validateObjectId, verifyToken, isAdmin, deleteChecking)
router.post('/savings/:userId', validateObjectId, verifyToken, isAdmin, deleteSavings)
router.put('/tranfer', verifyToken, isAdmin, addMoney)
router.get('/transfer', verifyToken, isAdmin, getAllTransations)


module.exports = router;