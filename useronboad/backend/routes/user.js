const express = require('express');
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/auth');

const router = express.Router();

router.get('/profile', verifyToken, userController.getProfile);
router.put('/profile', verifyToken, userController.updateProfile);
router.get('/count', userController.getUsersCount);

// Family members routes
router.post('/family', verifyToken, userController.addFamilyMember);
router.get('/family', verifyToken, userController.getFamilyMembers);
router.put('/family/:memberId', verifyToken, userController.updateFamilyMember);
router.delete('/family/:memberId', verifyToken, userController.deleteFamilyMember);

module.exports = router;
