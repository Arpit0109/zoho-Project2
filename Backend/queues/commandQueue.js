const Queue = require("bull");

const redisHost = process.env.REDIS_HOST || "redis";
const redisPort = parseInt(process.env.REDIS_PORT, 10) || 6379;

const commandQueue = new Queue("command-queue", {
  redis: {
    host: redisHost,
    port: redisPort,
  },
});

module.exports = commandQueue;
