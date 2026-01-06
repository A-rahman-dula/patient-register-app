const Patient = require("../Models/Patient");

// Create a new patient
const createPatient = async (req, res) => {
    let { firstName, lastName, age, gender, address, contactNumber, medicalHistory } = req.body;

    // Validate required fields
    if(!firstName || !lastName || !age || !gender || !address || !contactNumber) {
        return res.status(400).json({ message: "All required fields must be filled." });
    }

    // Validate data types
    if(
        typeof firstName !== "string" ||
        typeof lastName !== "string" ||
        typeof address !== "string" ||
        (medicalHistory != null && typeof medicalHistory !== "string") ||
        typeof contactNumber !== "string" ||
        typeof age !== "number" ||
        typeof gender !== "string"
    ) {
        return res.status(400).json({ message: "Invalid data types provided." });
    }


    firstName = firstName.trim();
    lastName = lastName.trim();
    address = address.trim();
    contactNumber = contactNumber.trim();
    medicalHistory = medicalHistory ? medicalHistory.trim() : "";
    
    // Additional validations
    if(firstName.length < 2 || firstName.length > 50) {
        return res.status(400).json({ message: "First name must be between 2 and 50 characters." });
    }
    if(lastName.length < 2 || lastName.length > 50) {
        return res.status(400).json({ message: "Last name must be between 2 and 50 characters." });
    }
    if(age < 0 || age > 150) {
        return res.status(400).json({ message: "Age must be between 0 and 150." });
    }
    if (!["Male", "Female", "Other"].includes(gender)) {
        return res.status(400).json({ message: "Gender must be 'Male', 'Female', or 'Other'." });
    }
    if(address.length < 5 || address.length > 200) {
        return res.status(400).json({ message: "Address must be between 5 and 200 characters." });
    }
    if(!/^[0-9]{10}$/.test(contactNumber)) {
        return res.status(400).json({ message: "Contact number must be exactly 10 digits." });
    }
    if(medicalHistory.length > 1000) {
        return res.status(400).json({ message: "Medical history cannot exceed 1000 characters." });
    }

    const existingPatient = await Patient.findOne({ contactNumber });
    if (existingPatient) {
        return res.status(409).json({ message: "A patient with this contact number already exists." });
    }
    
    // Create and save the new patient

    try {
        const patient = new Patient({ firstName, lastName, age, gender, address, contactNumber, medicalHistory });
        await patient.save();
        res.status(201).json(patient);
    } catch (error) {
        if (error && error.code === 11000) {
            return res.status(409).json({ message: "A patient with this contact number already exists." });
        }
        res.status(400).json({ message: error.message });
    }

   
};

// Get all patients
const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.status(200).json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPatient,
    getPatients,
};
