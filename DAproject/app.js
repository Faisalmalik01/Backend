const express = require('express');
const app = express();

const userModel = require('./models/user');
const postModel = require('./models/post');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require('path');

const upload = require('./config/multerconfig')

app.set('view engine', 'ejs');

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());





// Home route
app.get('/', (req, res) => {
  res.render('index', { title: 'Home Page' });
});

app.get('/profile/upload', (req, res) => {
  res.render('profile-upload')
  
});

app.post('/upload', isLoggedIn, upload.single('image') , async (req, res) => {
   const user =  await userModel.findOne({email: req.user.email});
   user.profilepic = req.file.filename;
   await user.save();
   res.redirect('/profile');
  
});





// Login route
app.get('/login', (req, res) => {
  res.render('login', { title: 'Login Page' });
});


// Register route
app.post('/register', async (req, res) => {
  try {
    const { username, name, password, email, age } = req.body;

    // Validate required fields
    if (!username || !name || !password || !email) {
      return res.status(400).send('All required fields must be filled');
    }

    // Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = await userModel.create({
      username,
      name,
      password: hashedPassword,
      email,
      age
    });
    let token = jwt.sign({ email: email, userid: newUser._id }, 'shhhhh');
    res.cookie('token', token, { httpOnly: true });

    // res.status(201).send('User registered successfully');
    res.status(200).redirect('/profile');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error registering user');
  }
});


app.get('/register', (req, res) => {
  res.render('index');
})


// Handle login POST request
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).send('Invalid email or password');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).send('Invalid email or password');
    }
    let token = jwt.sign({ email: email, userid: user._id },
      'shhhhh');
    res.cookie('token', token, { httpOnly: true });
    res.status(200).redirect('/profile');

  } catch (error) {
    console.error(error);
    res.status(500).send('Error logging in user');
  }
});


// Logout route
app.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
});

// middleware - protect routes
function isLoggedIn(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).redirect('/login');
  }
  try {
    const data = jwt.verify(token, "shhhhh");
    req.user = data;
    next();
  } catch (err) {
    return res.status(401).send('Invalid or expired token');
  }
}

// 
app.get('/profile', isLoggedIn, async (req, res) => {
  try {
    const user = await userModel.findOne({ email: req.user.email });
    if (!user) {
      return res.status(404).send('User not found');
    }
    const posts = await postModel.find({ user: user._id })
      .sort({ createdAt: -1 })
      .lean();


    res.render('profile', { user, posts });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error loading profile');
  }
});

//like
app.get('/like/:id', isLoggedIn, async (req, res) => {

  const post = await postModel.findOne({ _id: req.params.id }).populate('user');
  if (post.likes.indexOf(req.user.userid) === -1) {
    post.likes.push(req.user.userid);
  } else {
    post.likes.splice(post.likes.indexOf(req.user.userid), 1);
  }

  await post.save();
  res.redirect('/profile');
});

//edit
app.get('/edit/:id', isLoggedIn, async (req, res) => {

  const post = await postModel.findOne({ _id: req.params.id }).populate('user');
  res.render('edit', { post });

});

//update post 
app.post('/update/:id', isLoggedIn, async (req, res) => {

  const post = await postModel.findOneAndUpdate({ _id: req.params.id }, { content: req.body.content });
  res.redirect('/profile');

});

// 
app.post('/post', isLoggedIn, upload.single('postImage'), async (req, res) => {
  const user = await userModel.findOne({ email: req.user.email });
  const { content } = req.body;

  const postData = {
    user: user._id,
    content
  };

  if (req.file) {
    postData.image = req.file.filename;
  }

  const post = await postModel.create(postData);

  user.posts.push(post._id);
  await user.save();
  res.redirect('/profile');
});




app.listen(3000, () => {
  console.log('Server is running on port 3000');
});