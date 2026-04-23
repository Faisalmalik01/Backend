# Data Association

This project is a simple demonstration of how to handle data associations in MongoDB using Mongoose. It focuses on the relationship between users and their posts.

## Key Concepts

- **Referencing:** How to store references (ObjectIDs) of one model within another.
- **Mongoose Models:** Defining schemas that relate to each other.
- **Manual Association:** Showing the process of creating a post and then updating the user's list of post references.

## Project Structure

- `app.js`: Contains example routes for creating users and posts, and associating them.
- `models/`:
  - `user.js`: User schema with an array of post references.
  - `posts.js`: Post schema with a reference to the user who created it.

## Usage

The project provides basic routes to demonstrate the functionality:
- `/create`: Creates a hardcoded user.
- `/post/create`: Creates a post and associates it with a specific user ID.
