const pino = require("pino");
const { env } = require("../config/env");

exports.logger = pino({ level: env.logLevel });
