const express = require('express');
const app = express();

const userModel = require('./usermodel');

app.get('/', (req, res) => {
    res.send('YO wasuppp');
});



    // curd opeartions


//1. Create
app.get('/create', async (req, res) => {
   let userCreated = await userModel.create({
        name: 'John Doe',
        username: 'johndoe',
        email: 'john123@gmail.com',
        age: 25
    })

    res.send(userCreated);
});

//2.Read 
app.get('/read', async (req, res) => {
   let users = await userModel.find();
    res.send(users);
})

//3. Update
app.get('/update', async (req, res) => {
   let updatedUser = await userModel.findOneAndUpdate({
    username: 'johndoe'
   }, {
    name: 'John D',
   }, {new: true})
    res.send(updatedUser);
});

//4.Delete
app.get('/delete', async (req, res) => {
    let users = await userModel.findOneAndDelete({username: 'johndoe'});
    res.send(users);
})





app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
