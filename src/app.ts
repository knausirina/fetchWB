import { migrate } from "#postgres/knex.js";
import {startCronJob} from "#cron/cron.js";
import { fetchDataAndSave } from "#savedata/Service.js";

await migrate.latest();

fetchDataAndSave();

startCronJob();
