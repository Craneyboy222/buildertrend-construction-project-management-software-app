
# API Endpoints Documentation

## Authentication

### POST /api/login
- **Description**: Log in a user.
- **Request Body**:
  - `email` (string)
  - `password` (string)
- **Responses**:
  - `200`: Successfully logged in, returns a JWT token.
  - `401`: Invalid credentials.

### POST /api/register
- **Description**: Register a new user.
- **Request Body**:
  - `name` (string)
  - `email` (string)
  - `password` (string)
- **Responses**:
  - `201`: User registered successfully.
  - `400`: Invalid input.

## Projects

### GET /api/projects
- **Description**: Retrieve a list of all projects.
- **Responses**:
  - `200`: Returns an array of project objects.

### POST /api/projects
- **Description**: Create a new project.
- **Request Body**:
  - `name` (string)
  - `description` (string)
  - `start_date` (date)
  - `end_date` (date)
  - `budget` (number)
- **Responses**:
  - `201`: Project created successfully.
  - `400`: Invalid input.

### GET /api/projects/:id
- **Description**: Retrieve details of a specific project.
- **Responses**:
  - `200`: Returns the project object.
  - `404`: Project not found.
