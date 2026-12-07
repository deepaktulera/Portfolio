import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        category: {
            type: String,
            trim: true,
            default: "Full Stack MERN Application",
        },
        statusBadge: {
            type: String,
            trim: true,
            default: "Implemented",
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        tags: [
            {
                type: String,
                trim: true,
            },
        ],
        features: [
            {
                type: String,
                trim: true,
            },
        ],
        plannedFeatures: [
            {
                type: String,
                trim: true,
            },
        ],
        githubLink: {
            type: String,
            default: "",
        },
        liveLink: {
            type: String,
            default: "",
        },
        featured: {
            type: Boolean,
            default: true,
        },
        order: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
