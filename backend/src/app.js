const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");
const { logger } = require("./utils/logger");

const requestId = require("./middleware/requestId.middleware");
const errorMiddleware = require("./middleware/error.middleware");

const doctorsRoutes = require("./routes/doctors.routes");
const patientsRoutes = require("./routes/patients.routes");
const appointmentsRoutes = require("./routes/appointments.routes");
const healthRoutes = require("./routes/health.routes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestId);
app.use(pinoHttp({ logger, customProps: (req) => ({ requestId: req.requestId }) }));

app.use("/health", healthRoutes);
app.use("/doctors", doctorsRoutes);
app.use("/patients", patientsRoutes);
app.use("/", appointmentsRoutes);

app.use(errorMiddleware);

module.exports = { app };
