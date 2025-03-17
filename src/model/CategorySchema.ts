import mongoose from "mongoose";

const CategorySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    name: {
        type: String,
        required: true
    },
    icon: {
        type: String
    }
},{
    timestamps: true
})

export const CategoryModel = mongoose.model('Category', CategorySchema)