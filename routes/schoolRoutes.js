const express = require('express');
const router = express.Router();
const { addSchool, listSchools } = require('../controllers/schoolController');
const validateSchool = require('../middlewares/validateSchool');

// Note: Because we used app.use('/api', ...) in server.js, 
// these map to /api/addSchool and /api/listSchools
router.post('/addSchool', validateSchool, addSchool);
router.get('/listSchools', listSchools);

module.exports = router;