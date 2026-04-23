# File-Based Notes App

A simple application for creating, reading, editing, and deleting notes, using the filesystem for storage.

## Features

- **Create Notes:** Saves notes as `.txt` files in the `files/` directory.
- **Read Notes:** Displays the content of specific note files.
- **Edit Notes:** Rename note files.
- **Delete Notes:** Remove note files from the system.
- **EJS Templating:** Uses EJS for rendering the main interface.

## Project Structure

- `index.js`: Main server file handling routes and file operations.
- `files/`: Directory where note files are stored.
- `views/`: EJS templates for the user interface.
- `public/`: Static assets.

## How it works

This project demonstrates basic Node.js `fs` (FileSystem) module usage, including:
- `fs.readdir` to list files.
- `fs.writeFile` to create new files.
- `fs.readFileSync` to read file content.
- `fs.unlink` to delete files.
- `fs.rename` to rename files.
