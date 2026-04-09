// services/sshService.js

const { Client } = require("ssh2");

const runSSHCommand = (ip, username, password, command) => {
  return new Promise((resolve, reject) => {
    const conn = new Client();

    conn
      .on("ready", () => {
        conn.exec(command, (err, stream) => {
          if (err) return reject(err);

          let output = "";

          stream.on("data", (data) => {
            output += data.toString();
          });

          stream.on("close", () => {
            conn.end();
            resolve(output);
          });
        });
      })
      .on("error", (err) => {
        reject(err);
      })
      .connect({
        host: ip,
        port: 22,
        username,
        password,
      });
  });
};

// Check if node is online

const checkNodeStatus = (ip, username, password) => {
  return new Promise((resolve) => {
    const conn = new Client();

    let resolved = false; // 🔥 prevent multiple resolve

    conn
      .on("ready", () => {
        if (!resolved) {
          resolved = true;
          conn.end();
          resolve("online");
        }
      })
      .on("error", () => {
        if (!resolved) {
          resolved = true;
          resolve("offline");
        }
      })
      .on("close", () => {
        if (!resolved) {
          resolved = true;
          resolve("offline");
        }
      })
      .connect({
        host: ip,
        port: 22,
        username,
        password,
        readyTimeout: 5000, // ⏱️ important
      });

    // 🔥 HARD TIMEOUT (VERY IMPORTANT)
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        conn.end();
        resolve("offline");
      }
    }, 6000);
  });
};
module.exports = { runSSHCommand,checkNodeStatus  };