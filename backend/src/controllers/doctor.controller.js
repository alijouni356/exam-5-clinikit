const doctorModel = require("../models/doctor.model");

exports.create = async (req, res, next) => {
  try {
    const doc = await doctorModel.create(req.body);
    res.status(201).json(doc);
  } catch (e) { next(e); }
};

exports.list = async (_req, res, next) => {
  try {
    const docs = await doctorModel.list();
    res.json(docs);
  } catch (e) { next(e); }
};
