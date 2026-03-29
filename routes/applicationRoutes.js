const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const upload = require('../middleware/upload');

// Public route for submission
router.post('/applications', upload.single('cvFile'), applicationController.submitApplication);

// Admin route for filtering
router.get('/admin/applications', applicationController.getApplications);

module.exports = router;
