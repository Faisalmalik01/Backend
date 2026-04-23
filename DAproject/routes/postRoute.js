const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Post = require('../models/post'); // adjust path to your Post model

// Multer config — saves to public/images/posts/
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images/posts/');
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  allowed.includes(file.mimetype) ? cb(null, true) : cb(new Error('Only images are allowed'), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

// POST /post — create a new post (text + optional image)
router.post('/post', upload.single('postImage'), async (req, res) => {
  try {
    const { content } = req.body;

    const postData = {
      content,
      user: req.user._id,         // assumes req.user is set by your auth middleware
      likes: [],
    };

    if (req.file) {
      postData.image = req.file.filename; // store filename in DB
    }

    await Post.create(postData);
    res.redirect('/profile');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating post');
  }
});

module.exports = router;
