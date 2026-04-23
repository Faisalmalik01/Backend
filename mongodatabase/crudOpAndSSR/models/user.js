const mongoose = require('mongoose'); 

mongoose.connect('mongodb://127.0.0.1:27017/crudSSRDB');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
});
const User = mongoose.model('User', userSchema);
module.exports = User;
 