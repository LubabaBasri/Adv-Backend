## Files I Created & Their Purpose

### `server.js`

This is the main entry file of the project.

Responsibilities:

* Loads environment variables from `.env`
* Connects to the database
* Starts the server


### `src/app.js`

Handles incoming requests and application routes.

Responsibilities:

* Creates the Express application
* Handles API requests
* Contains CRUD route implementations and practice code

### `src/db/db.js`

Handles the database connection.

Responsibilities:

* Connects the application to MongoDB
* Displays a success message after a successful connection

### `src/models/node.module.js`

Defines the structure of a Note.

Each note contains:

* `title`
* `description`

### `package.json`

Contains project information and dependencies.

Includes:

* Project name
* Installed packages
* Scripts used to run the project

## What I Learned & Practiced

### Step 1 — Project Setup

* Initialized a Node.js project
* Installed Express, Mongoose, dotenv, and Nodemon

### Step 2 — Built a Basic Server

* Created a server running on Port 3000
* Verified that the server works correctly

### Step 3 — Connected to MongoDB

* Created a MongoDB Atlas database
* Connected the application to MongoDB
* Stored the connection string in `.env`

### Step 4 — Created a Note Model

* Defined the Note schema
* Added title and description fields

### Step 5 — Practiced CRUD Operations

* Create a note
* Read notes
* Update a note
* Delete a note

### Step 6 — Environment Variables & Security

* Learned how to store sensitive information securely
* Used `.env` for configuration values
* Prevented `.env` from being uploaded to GitHub


