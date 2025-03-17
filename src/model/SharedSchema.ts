import mongoose from "mongoose";

const SharedSchema = new mongoose.Schema({
    taskId: {
        type: mongoose.Types.ObjectId,
        ref: "Task"
    },
    ownerId : {
        type: mongoose.Types.ObjectId,
        ref: "User"
    },
    userId : {
        type: mongoose.Types.ObjectId,
        ref: "User"
    }
}, {
    timestamps: true
})

export const SharedModel = mongoose.model('Shared', SharedSchema)