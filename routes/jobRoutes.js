const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');

// Public routes
router.get('/jobs', jobController.getPublicJobs);

// Admin routes
router.post('/admin/jobs', jobController.createJob);
router.put('/admin/jobs/:id', jobController.updateJob);
router.delete('/admin/jobs/:id', jobController.deleteJob);
router.patch('/admin/jobs/:id/toggle', jobController.toggleJobVisibility);

module.exports = router;
