import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
    categoryId: {
        type: mongoose.Types.ObjectId,
        ref: "Category"
    },
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    title: {
        type: String
    },
    body: {
        type: String
    }
}, {
    timestamps: true
})

export const TaskModel = mongoose.model('Task', TaskSchema)