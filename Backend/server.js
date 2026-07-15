require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const startCronJob = require("./services/cronService");
const { startAllSchedules } = require("./services/schedulerService");

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();

    startCronJob();
    startAllSchedules();

    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
