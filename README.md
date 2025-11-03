# Mission-2-BE

## Setup

1. Install dependencies: `npm install`
2. Set up your MySQL database and update `.env` with connection details.
3. Run the server: `npm start` or `npm run dev`

## API Endpoints

| Method | Endpoint          | Description                  | Request Body (JSON)                          | Response (JSON)                  |
|--------|-------------------|------------------------------|----------------------------------------------|----------------------------------|
| GET    | /api/users       | Get all users               | -                                            | `[{ id, fullName, userName, email, password }]` |
| GET    | /api/users/:id   | Get user by ID              | -                                            | `{ id, fullName, userName, email, password }` or 404 |
| POST   | /api/users       | Create a new user           | `{ fullName, userName, email, password }`   | `{ id }` (201) or 400/409/500    |
| PUT    | /api/users/:id   | Update user by ID           | `{ fullName, userName, email, password }`   | `{ message: "User updated successfully" }` (200) or 400/404/409/500 |
| DELETE | /api/users/:id   | Delete user by ID           | -                                            | 204 or 404/500                  |

### Notes
- Passwords are hashed using bcrypt.
- Validation: All fields required; email must be valid; password >= 8 characters.
- Errors: 400 for validation, 404 for not found, 409 for duplicates, 500 for server errors.
- IDs are UUIDs generated on creation.

#### env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=mission-be-1
DB_PORT=3306
