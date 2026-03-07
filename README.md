# Assignment API Reference

## Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/assignment` | `GET` | Retrieve all assignments. |
| `/api/assignment` | `POST` | Create a new assignment. |
| `/api/assignment/:id` | `PATCH` | Update part of an existing assignment by ID. |
| `/api/assignment/:id` | `DELETE` | Delete an assignment by ID. |

## Response Format

- Success responses include a `message` field and, depending on endpoint, `assignments` or `assignment`.
- Validation errors return `400` with a single `message` string.
- Not found errors return `404` with `message: "Assignment not found"`.
- Runtime errors return `500` with `message` and an `error` field.

## Exact Error Handling By Endpoint

### `GET /api/assignment`
- `200`: `Assignments retrieved successfully`
- `500`: `Error retrieving assignments`

### `POST /api/assignment`
- `201`: `Assignment created successfully`
- `400`: `Invalid JSON body`
- `400`: `Missing required fields: title, dueDate, status`
- `400`: `Invalid status value`
- `400`: `Invalid dueDate value`
- `400`: `Invalid date value`
- `500`: `Error creating assignment`

### `PATCH /api/assignment/:id`
- `200`: `Assignment updated successfully`
- `400`: `Invalid assignment id`
- `400`: `Invalid JSON body`
- `400`: `No fields provided for update`
- `400`: `Invalid status value`
- `400`: `Invalid dueDate value`
- `400`: `Invalid date value`
- `404`: `Assignment not found`
- `500`: `Error updating assignment`

### `DELETE /api/assignment/:id`
- `200`: `Assignment deleted successfully`
- `400`: `Invalid assignment id`
- `404`: `Assignment not found`
- `500`: `Error deleting assignment`

## Testing

- See [TEST_CASES.md](TEST_CASES.md) for a full matrix that covers success paths and all documented error branches.
