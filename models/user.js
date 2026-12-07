let mongoose = require('mongoose');
let passportLocalMongoose = require('passport-local-mongoose').default;

let User = mongoose.Schema({
    username: {
        type: String,
        default: "",
        trim: true,
        required: 'Username is required'
    },
    email: {
        type: String,
        default: "",
        trim: true,
        required: 'Email is required'
    },
    displayName: {
        type: String,
        default: "",
        trim: true,
        required: 'Display name is required'
    },
    created: {
        type: Date,
        default: Date.now
    },
    updated: {
        type: Date,
        default: Date.now
    }
},
{
    collection: 'user'
})

let options = ({ missingPasswordError: 'Wrong or missing password' });
User.plugin(passportLocalMongoose, options);
module.exports.User = mongoose.model('User', User);