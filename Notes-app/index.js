const express = require('express'); // importing the express module
const path = require('path'); // importing the path module
const app = express(); // creating an express application

app.use(express.json()); // middleware to parse JSON request bodies
app.use(express.urlencoded({ extended: true })); // middleware to parse URL-encoded request bodies
app.use(express.static(path.join(__dirname, 'public'))); // serving static files from the 'public' directory


app.set('view engine', 'ejs'); // setting EJS as the templating engine


app.get('/', (req, res) => {
    res.render('index'); // rendering the index.ejs file
});

app.get('/profile/:username', (req, res) => {
    // const username = req.params.username; // extracting the username from the URL
    // res.render('profile', { username }); // rendering the profile.ejs file with the username

    res.send(`Welcome to the profile page of ${req.params.username}`); // sending a response with the username  

})





















app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000'); // starting the server on port 3000
});



