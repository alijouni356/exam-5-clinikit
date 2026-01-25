const patientModel = require("../models/patient.model");

exports.create = async (req, res, next) => {
  try {
    const patient = await patientModel.create(req.body);
    res.status(201).json(patient);
  } catch (e) { next(e); }
};

exports.list = async (_req, res, next) => {
  try {
    const patients = await patientModel.list();
    res.json(patients);
  } catch (e) { next(e); }
};
