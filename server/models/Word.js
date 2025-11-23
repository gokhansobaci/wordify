import mongoose from "mongoose";

const wordSchema = new mongoose.Schema(
    {
        english: {
            type: String,
            required: true,
            trim: true,
        },
        turkish: {
            type: String,
            required: true,
            trim: true,
        },
        level: {
            type: String, // A1, A2, B1...
            enum: ["A1", "A2", "B1", "B2", "C1", "C2"],
            default: "A1",
        },
        example: {
            type: String,
            default: "",
            trim: true,
        },
    },
    {
        timestamps: true, // createdAt, updatedAt
    }
);

const Word = mongoose.model("Word", wordSchema);

export default Word;
