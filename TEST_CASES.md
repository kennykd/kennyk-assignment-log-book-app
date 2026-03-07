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
| TC-07 | `/api/assignment` | `POST` | malformed JSON (example: `{ "title": "Bad JSON"`) | `400` | Returns `Invalid JSON body`. |
| TC-08 | `/api/assignment` | `POST` | `{ "title": "Bad Status", "dueDate": "2026-03-10", "status": "Done" }` | `400` | Returns `Invalid status value`. |
| TC-09 | `/api/assignment` | `POST` | `{ "title": "Bad DueDate", "dueDate": "not-a-date", "status": "Create" }` | `400` | Returns `Invalid dueDate value`. |
| TC-10 | `/api/assignment` | `POST` | `{ "title": "Bad Date", "dueDate": "2026-03-10", "status": "Create", "date": "not-a-date" }` | `400` | Returns `Invalid date value`. |
| TC-11 | `/api/assignment/1` | `PATCH` | `{ "status": "Submitted" }` | `200` | Updates existing assignment and returns updated object with same `id`. |
| TC-12 | `/api/assignment/1` | `PATCH` | `{ "title": "Updated Title", "description": "Updated description" }` | `200` | Partially updates fields while preserving other existing values. |
| TC-13 | `/api/assignment/9999` | `PATCH` | `{ "status": "Submitted" }` | `404` | Returns `Assignment not found`. |
| TC-14 | `/api/assignment/abc` | `PATCH` | `{ "status": "Submitted" }` | `400` | Returns `Invalid assignment id`. |
| TC-15 | `/api/assignment/1` | `PATCH` | malformed JSON (example: `{ "status": "Submitted"`) | `400` | Returns `Invalid JSON body`. |
| TC-16 | `/api/assignment/1` | `PATCH` | `{}` | `400` | Returns `No fields provided for update`. |
| TC-17 | `/api/assignment/1` | `PATCH` | `{ "status": "Done" }` | `400` | Returns `Invalid status value`. |
| TC-18 | `/api/assignment/1` | `PATCH` | `{ "dueDate": "not-a-date" }` | `400` | Returns `Invalid dueDate value`. |
| TC-19 | `/api/assignment/1` | `PATCH` | `{ "date": "not-a-date" }` | `400` | Returns `Invalid date value`. |
| TC-20 | `/api/assignment/1` | `DELETE` | None | `200` | Deletes assignment successfully. |
| TC-21 | `/api/assignment/1` | `DELETE` | None | `404` | Returns `Assignment not found` if already deleted. |
| TC-22 | `/api/assignment/abc` | `DELETE` | None | `400` | Returns `Invalid assignment id`. |

## Optional Extra Checks
- After `TC-20`, call `GET /api/assignment` and confirm deleted ID is no longer present.
- Create two assignments and confirm IDs increment (e.g., 1, 2).
- For all `500` catch paths, use controlled fault injection (if added later) because they are not normally reproducible through regular HTTP input.
