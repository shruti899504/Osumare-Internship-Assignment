# Project Report – Osumare Full Stack Developer Intern Assignment

## Scope
The assignment contains a responsive landing page and a task management REST API.

## Frontend approach
The frontend uses React with Vite. The page is divided into clear sections: navigation, hero, introduction, services, contact and footer. CSS Grid and Flexbox handle layout. Media queries adjust navigation, columns, spacing and typography for smaller screens. The mobile navigation uses React state and exposes its expanded state to assistive technology.

The supplied Figma file still needs to be compared against the implementation. The design URL was not readable in the development workspace, so this starter page must not be described as pixel-perfect until it has been checked against the actual design.

## Backend approach
The backend uses Express and keeps task records in an array. Each task has an ID, title, description, completion state and creation timestamp.

### Main algorithm choices
1. **Create:** validate required fields, construct a task, assign the next numeric ID and append it to the array.
2. **Read all:** copy the array, apply optional completion filtering and sorting, then calculate an offset and use `slice()` for pagination.
3. **Read one:** convert the route ID to a number and search the array.
4. **Update:** locate the task and replace its editable fields after validation.
5. **Delete:** find the array index and remove one record using `splice()`.

## Validation and error handling
The API checks that title and description are non-empty strings. Unknown task IDs return 404, invalid input returns 400, and a final Express error middleware returns a generic 500 response without exposing internal details.

## Limitations
- Data is stored only in memory and is lost when the process restarts, as required by the assignment.
- There is no authentication because it is optional.
- The frontend copy and visual styling are starter content and must be reconciled with the provided Figma design.

## Manual test plan
- Create a task with valid data (201).
- Create a task with a missing title (400).
- Retrieve all tasks (200).
- Retrieve an existing ID (200).
- Retrieve an unknown ID (404).
- Update an existing task (200).
- Delete an existing task (200).
- Delete an unknown ID (404).
- Verify pagination, sorting and completion filtering on GET /tasks.
