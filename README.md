# REST API with CRUD Operations

This is a simple REST API built with Node.js and Express that provides CRUD (Create, Read, Update, Delete) operations for items stored in an in-memory array.

## Features

- **Create**: Add new items
- **Read**: Retrieve all items or a specific item by ID
- **Update**: Modify existing items
- **Delete**: Remove items

Data is stored in memory (array), so it will be lost when the server restarts.

## Installation

1. Make sure you have Node.js installed.
2. Run `npm install` to install dependencies.

## Running the Server

```bash
npm start
```

The server will start on port 3000.

## API Endpoints

### Get All Items
- **GET** `/items`
- Returns a JSON array of all items.

### Create a New Item
- **POST** `/items`
- Body: JSON object (e.g., `{"name": "Item Name", "description": "Item description"}`)
- Returns the created item with an auto-generated ID.

### Get a Specific Item
- **GET** `/items/:id`
- Returns the item with the specified ID.

### Update an Item
- **PUT** `/items/:id`
- Body: JSON object with updated fields
- Returns the updated item.

### Delete an Item
- **DELETE** `/items/:id`
- Returns 204 No Content on success.

## Example Usage

Using curl:

```bash
# Start the server in another terminal
npm start

# Create an item
curl -X POST http://localhost:3000/items -H "Content-Type: application/json" -d '{"name": "Sample Item", "description": "This is a sample"}'

# Get all items
curl http://localhost:3000/items

# Get a specific item (replace 1 with actual ID)
curl http://localhost:3000/items/1

# Update an item
curl -X PUT http://localhost:3000/items/1 -H "Content-Type: application/json" -d '{"name": "Updated Item", "description": "Updated description"}'

# Delete an item
curl -X DELETE http://localhost:3000/items/1
```

## Notes

- IDs are auto-generated integers starting from 1.
- No authentication or validation is implemented.
- Data persists only during server runtime.