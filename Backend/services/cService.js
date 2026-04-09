const { exec } = require("child_process");
const path = require("path");

const getProcesses = () => {
  return new Promise((resolve, reject) => {

    const exePath = path.join(__dirname, "../c_modules/process.exe");

    exec(`"${exePath}"`, (err, stdout) => {
      if (err) return reject(err);
      resolve(stdout);
    });

  });
};

module.exports = { getProcesses };