const express = require('express');
const app = express();

const userModel = require('./models/user');

const cookieParser = require('cookie-parser');
const Path = require('path');

const bcrypt = require('bcrypt');
const jwt =  require('jsonwebtoken');

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(Path.join(__dirname, 'public')));

app.use(cookieParser());




app.get('/', (req, res) => {
    res.render('index');
});

app.post('/create',  (req, res) => {
    const { username, email, password, age } = req.body;

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async (err, hash) => {
            const newUser = await userModel.create({ username, email, password: hash, age });

            let token = jwt.sign({email}, 'shhh');
            res.cookie('token', token);

            res.send(newUser);
        });
    });





});

app.get('/login', (req, res) => {
   res.render('login');
});


app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).send('User not found');
    }

    bcrypt.compare(password, user.password, (err, result) => {
        if(result) {
            let token = jwt.sign({email}, 'shhh');
            res.cookie('token', token);
            res.send('Login successful');
        }else{
            res.send('Invalid credentials');
        }
    });
});

app.get('/logout', (req, res) => {
    res.clearCookie('token');
    res.send('Logged out successfully');

    res.redirect('/');
});



app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
