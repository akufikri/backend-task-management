import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({
    username : {
        type: String,
        required: true
    },
    email : {
        type: String,
        unique: true,
        required: true
    },
    image: {
        type: String,
    },
    password: {
        type: String,
        required: true
    },
    is_active : {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
})

export const UserModel = mongoose.model('User', UserSchema)