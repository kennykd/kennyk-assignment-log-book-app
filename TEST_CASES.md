# Assignment API Test Cases

Use base URL: `http://localhost:3000`

## Precondition
- Start the app with `npm run dev`.
- Run tests in order because this API uses in-memory data.

## Test Cases

| ID | Endpoint | Method | Request Body | Expected Status | Expected Result |
|---|---|---|---|---|---|
| TC-01 | `/api/assignment` | `GET` | None | `200` | Returns message and `assignments` array (can be empty). |
| TC-02 | `/api/assignment` | `POST` | `{ "title": "Math Homework", "dueDate": "2026-03-10", "status": "Create" }` | `201` | Creates assignment and returns created object with numeric `id`. |
| TC-03 | `/api/assignment` | `POST` | `{ "title": "Physics Lab", "dueDate": "2026-03-15", "status": "On Process", "description": "Lab report" }` | `201` | Creates assignment with optional fields included. |
| TC-04 | `/api/assignment` | `POST` | `{ "dueDate": "2026-03-15", "status": "Create" }` | `400` | Returns missing required fields error for absent `title`. |
| TC-05 | `/api/assignment` | `POST` | `{ "title": "No Due Date", "status": "Create" }` | `400` | Returns missing required fields error for absent `dueDate`. |
| TC-06 | `/api/assignment` | `POST` | `{ "title": "No Status", "dueDate": "2026-03-15" }` | `400` | Returns missing required fields error for absent `status`. |
| TC-07 | `/api/assignment/1` | `PATCH` | `{ "status": "Submitted" }` | `200` | Updates existing assignment and returns updated object with same `id`. |
| TC-08 | `/api/assignment/1` | `PATCH` | `{ "title": "Updated Title", "description": "Updated description" }` | `200` | Partially updates fields while preserving other existing values. |
| TC-09 | `/api/assignment/9999` | `PATCH` | `{ "status": "Submitted" }` | `404` | Returns `Assignment not found`. |
| TC-10 | `/api/assignment/abc` | `PATCH` | `{ "status": "Submitted" }` | `400` | Returns `Invalid assignment id`. |
| TC-11 | `/api/assignment/1` | `DELETE` | None | `200` | Deletes assignment successfully. |
| TC-12 | `/api/assignment/1` | `DELETE` | None | `404` | Returns `Assignment not found` if already deleted. |

## Optional Extra Checks
- After `TC-11`, call `GET /api/assignment` and confirm deleted ID is no longer present.
- Create two assignments and confirm IDs increment (e.g., 1, 2).
