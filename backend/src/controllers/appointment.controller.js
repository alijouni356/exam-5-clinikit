const appointmentService = require("../services/appointment.service");
const availabilityService = require("../services/availability.service");

exports.book = async (req, res, next) => {
  try {
    const result = await appointmentService.book(req.body);
    res.status(201).json(result);
  } catch (e) { next(e); }
};

exports.cancel = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const result = await appointmentService.cancel(id);
    res.json(result);
  } catch (e) { next(e); }
};

exports.list = async (req, res, next) => {
  try {
    const { doctorId, date } = req.query;
    const rows = await appointmentService.list({
      doctorId: doctorId ? Number(doctorId) : undefined,
      date: date ? String(date) : undefined
    });
    res.json(rows);
  } catch (e) { next(e); }
};

exports.availability = async (req, res, next) => {
  try {
    const doctorId = Number(req.query.doctorId);
    const date = String(req.query.date);
    const slotMinutes = req.query.slotMinutes ? Number(req.query.slotMinutes) : undefined;

    const slots = await availabilityService.getAvailability({ doctorId, date, slotMinutes });
    res.json(slots);
  } catch (e) { next(e); }
};
