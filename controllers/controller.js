const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

// Patient Controllers
const patientController = {
  // Get all patients
  getAllPatients: async (req, res) => {
    try {
      const patients = await Patient.find();
      res.json(patients);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get single patient
  getPatientById: async (req, res) => {
    try {
      const patient = await Patient.findById(req.params.id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      res.json(patient);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Create new patient
  createPatient: async (req, res) => {
    const patient = new Patient(req.body);
    try {
      const newPatient = await patient.save();
      res.status(201).json(newPatient);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Update patient
  updatePatient: async (req, res) => {
    try {
      const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      res.json(patient);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Delete patient
  deletePatient: async (req, res) => {
    try {
      const patient = await Patient.findByIdAndDelete(req.params.id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      res.json({ message: 'Patient deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

// Doctor Controllers
const doctorController = {
  // Get all doctors
  getAllDoctors: async (req, res) => {
    try {
      const doctors = await Doctor.find();
      res.json(doctors);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get single doctor
  getDoctorById: async (req, res) => {
    try {
      const doctor = await Doctor.findById(req.params.id);
      if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
      res.json(doctor);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Create new doctor
  createDoctor: async (req, res) => {
    const doctor = new Doctor(req.body);
    try {
      const newDoctor = await doctor.save();
      res.status(201).json(newDoctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Update doctor
  updateDoctor: async (req, res) => {
    try {
      const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
      res.json(doctor);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Delete doctor
  deleteDoctor: async (req, res) => {
    try {
      const doctor = await Doctor.findByIdAndDelete(req.params.id);
      if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
      res.json({ message: 'Doctor deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

// Appointment Controllers
const appointmentController = {
  // Get all appointments
  getAllAppointments: async (req, res) => {
    try {
      const appointments = await Appointment.find().populate('patient').populate('doctor');
      res.json(appointments);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get single appointment
  getAppointmentById: async (req, res) => {
    try {
      const appointment = await Appointment.findById(req.params.id).populate('patient').populate('doctor');
      if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
      res.json(appointment);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Create new appointment
  createAppointment: async (req, res) => {
    const appointment = new Appointment(req.body);
    try {
      const newAppointment = await appointment.save();
      res.status(201).json(newAppointment);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Update appointment
  updateAppointment: async (req, res) => {
    try {
      const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
      res.json(appointment);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },

  // Delete appointment
  deleteAppointment: async (req, res) => {
    try {
      const appointment = await Appointment.findByIdAndDelete(req.params.id);
      if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
      res.json({ message: 'Appointment deleted' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

module.exports = {
  patientController,
  doctorController,
  appointmentController
};