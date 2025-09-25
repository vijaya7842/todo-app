const mongoose = require('mongoose');

const todoschema = new mongoose.Schema({
    title: {
        type: String,  // use proper type
        required: true
    },
    category: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: false
    },
    user_id: {                    // ✅ add user reference
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',              // optional: points to User collection
        required: true
    },
    createdAt: {                  // small fix for camelCase
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Todo', todoschema);  // match your import in todo.js
