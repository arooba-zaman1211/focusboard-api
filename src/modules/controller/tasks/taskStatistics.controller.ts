/**
 * Implementation Requirements**

- [ ] Calculate statistics dynamically from the task collection.
- [ ] Do not hardcode statistical values.
- [ ] Ensure statistics reflect the current task data.

 */

/**
 | Endpoint | Expected Behaviour |
|:---|:---|
| `GET /api/tasks?status=pending` | Filter by status |
| `GET /api/tasks?priority=high` | Filter by priority |
| `GET /api/tasks?search=node` | Search task titles |
| `GET /api/tasks?status=pending&priority=high` | Combine filters |
| `GET /api/tasks?sortBy=createdAt&order=desc` | Sort by creation date |

**Implementation Requirements**

- [ ] Filter tasks by status.
- [ ] Filter tasks by priority.
- [ ] Search task titles.
- [ ] Support multiple filters in one request.
- [ ] Support ascending and descending sorting by creation date.
- [ ] Validate query parameters.

 */
import type { Request, Response } from "express";

import { getStats} from "../../service/tasks/task.service.js";

export const getStatData = async (
    req: Request,
    res: Response<{}>
): Promise<void> => {
    const stats = await getStats()
    res.status(200).json({"message":"Stats retrived successfully", "Stats": stats})
};