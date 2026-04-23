const mongoose = require('mongoose');



const postSchema = mongoose.Schema({
    postData: String,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    data: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Post', postSchema);

