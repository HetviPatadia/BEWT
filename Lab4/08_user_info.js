
const os = require('os');

const user = os.userInfo();

console.log("Username:", user.username);
console.log("User ID:", user.uid);
console.log("Group ID:", user.gid);
console.log("Home Directory:", user.homedir);
console.log("Shell:", user.shell);
