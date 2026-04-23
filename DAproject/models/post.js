const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: String,
    image: {
        type: String,
        default: null
    },
    likes: [
        { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
    ]
}, { timestamps: true });


module.exports = mongoose.model('Post', postSchema);