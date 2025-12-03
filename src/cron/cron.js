import { fetchDataAndSave } from "#savedata/Service.js";
import cron from "node-cron";

const asyncJob = async () => {
    fetchDataAndSave();
};

export const startCronJob = () => {
    cron.schedule("*/5 * * * *", asyncJob, {
        timezone: "Europe/Moscow",
    });
    console.log("Cron job scheduled to run every 5 minutes.");
};
