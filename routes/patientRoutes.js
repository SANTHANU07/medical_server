const express = require('express');
const { patientController } = require('../controllers/controller');
const router = express.Router();

// Get all patients
router.get('/', patientController.getAllPatients);

// Get single patient
router.get('/:id', patientController.getPatientById);

// Create patient
router.post('/', patientController.createPatient);

// Update patient
router.put('/:id', patientController.updatePatient);

// Delete patient
router.delete('/:id', patientController.deletePatient);

module.exports = router;