
const os = require('os');

const totalMemory = os.totalmem() / (1024 * 1024 * 1024);
const freeMemory = os.freemem() / (1024 * 1024 * 1024);

console.log("Total Memory:", totalMemory.toFixed(2), "GB");
console.log("Free Memory:", freeMemory.toFixed(2), "GB");
