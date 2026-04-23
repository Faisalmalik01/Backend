# DAproject

A social media-style web application built with Node.js, Express, and Mongoose. This project demonstrates user authentication, data association, and file uploads.

## Features

- **User Authentication:** Registration and login using `bcrypt` for password hashing and `jsonwebtoken` (JWT) for session management.
- **Profile Management:** Users can view their profiles and upload profile pictures using `multer`.
- **Posts:** Authenticated users can create, edit, and delete posts. Posts can also include images.
- **Interactions:** Users can like and unlike posts.
- **Data Association:** Uses Mongoose to link posts to users and maintain relationships between models.

## Technologies Used

- **Backend:** Node.js, Express
- **Database:** MongoDB (via Mongoose)
- **Templating:** EJS
- **Authentication:** JWT, Cookie-parser, Bcrypt
- **File Uploads:** Multer

## Project Structure

- `app.js`: Main entry point of the application.
- `models/`: Contains Mongoose schemas for `User` and `Post`.
- `routes/`: Express routes for handling different features.
- `views/`: EJS templates for the frontend.
- `public/`: Static assets like CSS and uploaded images.
- `config/`: Configuration files (e.g., Multer configuration).
