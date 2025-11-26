# Kanban Board Backend

This is the backend for a simple Kanban board application. It provides a RESTful API for managing cards and uses WebSockets for real-time updates.

## Features

*   CRUD operations for cards (Create, Read, Update, Delete).
*   WebSocket integration to notify clients of updates.

## Getting Started

### Prerequisites

*   Node.js and npm (or yarn) installed.
*   MongoDB instance running.

### Installation

1.  Clone the repository.
2.  Navigate to the `backEnd` directory:
    ```sh
    cd backEnd
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```
4.  Create a `.env` file by copying the `.env.example` file:
    ```sh
    cp .env.example .env
    ```
5.  Update the `.env` file with your MongoDB connection string and other environment variables.

### Running the Application

To start the server, run:

```sh
node server.js
```

The server will be running on `http://localhost:3001`.

## API Endpoints

*   `GET /cards`: Get all cards.
*   `POST /cards`: Create a new card.
*   `PUT /cards/:id`: Update a card.
*   `DELETE /cards/:id`: Delete a card.

## Technologies Used

*   Node.js
*   Express
*   Mongoose
*   Socket.IO
*   CORS
