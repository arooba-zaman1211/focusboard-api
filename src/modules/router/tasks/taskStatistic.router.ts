/**
 * Implementation Requirements**

- [ ] Calculate statistics dynamically from the task collection.
- [ ] Do not hardcode statistical values.
- [ ] Ensure statistics reflect the current task data.

 */

import express from "express";
import type { Router as ExpressRouter } from "express";
import { getStatData } from "../../controller/tasks/taskStatistics.controller.js";

const taskStatsRouter: ExpressRouter = express.Router();

taskStatsRouter.get(
    "/stats",
    getStatData
);

export default taskStatsRouter