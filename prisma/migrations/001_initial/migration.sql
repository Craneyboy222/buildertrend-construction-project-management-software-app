/* Initial migration */
CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

CREATE TABLE Projects (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    budget DECIMAL(18, 2) NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Tasks (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    assigned_to INTEGER REFERENCES Users(id),
    start_date DATE NOT NULL,
    end_date DATE,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Documents (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    name VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    uploaded_by INTEGER REFERENCES Users(id),
    upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Messages (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    sender_id INTEGER REFERENCES Users(id),
    recipient_id INTEGER REFERENCES Users(id),
    message TEXT NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE TimeEntries (
    id SERIAL PRIMARY KEY,
    task_id INTEGER REFERENCES Tasks(id),
    user_id INTEGER REFERENCES Users(id),
    hours DECIMAL(5, 2) NOT NULL,
    date DATE NOT NULL
);

CREATE TABLE Bids (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    contractor_id INTEGER,
    amount DECIMAL(18, 2) NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Subcontractors (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    name VARCHAR(255) NOT NULL,
    contact_info TEXT NOT NULL,
    status VARCHAR(50) NOT NULL
);

CREATE TABLE Reports (
    id SERIAL PRIMARY KEY,
    project_id INTEGER REFERENCES Projects(id),
    type VARCHAR(50) NOT NULL,
    generated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data JSONB NOT NULL
);