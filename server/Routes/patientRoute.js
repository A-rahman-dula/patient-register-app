const express = require("express");
const router = express.Router();

const {
	createPatient,
	getPatients,
} = require("../Controllers/patientController");

// Route to create a new patient
router.post("/register", createPatient);

// Route to get all patients
router.get("/", getPatients);

module.exports = router;
