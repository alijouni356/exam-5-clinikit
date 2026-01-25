// Assumption: all times are stored/handled as local clinic time (document this in README)
exports.toDayBounds = (dateYYYYMMDD) => {
  const start = `${dateYYYYMMDD} 00:00:00`;
  // next day in SQL: DATE_ADD
  const end = `${dateYYYYMMDD} 00:00:00`; // used with DATE_ADD in queries if desired
  return { start, end };
};

exports.combineDateTime = (dateYYYYMMDD, hhmm) => `${dateYYYYMMDD} ${hhmm}:00`;
