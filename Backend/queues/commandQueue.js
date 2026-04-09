const Queue = require("bull");

const redisHost = process.env.REDIS_HOST || "127.0.0.1";
const redisPort = parseInt(process.env.REDIS_PORT, 10) || 6379;

const commandQueue = new Queue("command-queue", {
  redis: {
    host: redisHost,
    port: redisPort,
  },
});

module.exports = commandQueue;