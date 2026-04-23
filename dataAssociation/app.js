const express = require('express');
const app = express();

const userModel = require('./models/user');
const postModel = require('./models/posts');
const user = require('./models/user');


app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/create', async (req, res) => {
    const user = await userModel.create({
        username: 'john_doe',
        email: 'john@gmail.com',
        age: 30
    });

    
});

app.get('/post/create', async (req, res) => {
    const post = await postModel.create({
        postData: 'This is my first post',
        user:'693a8882b2a7a6a041f832fe'
    });

    
    const user = await userModel.findById('693a8882b2a7a6a041f832fe')
        user.posts.push(post._id);
        await user.save();

        res.send({post, user});
        

});



app.listen(3000, ()=>{
    console.log('Server is running on port 3000');
})