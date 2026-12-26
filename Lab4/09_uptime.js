
const os = require('os');

const uptimeSeconds = os.uptime();
const uptimeHours = uptimeSeconds / 3600;

console.log("System Uptime in Seconds:", uptimeSeconds);
console.log("System Uptime in Hours:", uptimeHours.toFixed(2));
