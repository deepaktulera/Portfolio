import mongoose from "mongoose";

const skillItemSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        tag: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const skillCategorySchema = new mongoose.Schema(
    {
        id: { type: String, required: true, trim: true },
        title: { type: String, required: true, trim: true },
        description: { type: String, trim: true, default: "" },
        icon: { type: String, trim: true, default: "Code2" },
        accent: { type: String, trim: true, default: "indigo" },
        note: { type: String, trim: true, default: "" },
        skills: [skillItemSchema],
    },
    { _id: false }
);

const experienceSchema = new mongoose.Schema(
    {
        id: { type: String, required: true, trim: true },
        company: { type: String, required: true, trim: true },
        location: { type: String, trim: true, default: "" },
        position: { type: String, required: true, trim: true },
        department: { type: String, trim: true, default: "" },
        duration: { type: String, trim: true, default: "" },
        type: { type: String, trim: true, default: "" },
        summary: { type: String, trim: true, default: "" },
        responsibilities: [{ type: String, trim: true }],
    },
    { _id: false }
);

const educationSchema = new mongoose.Schema(
    {
        id: { type: String, required: true, trim: true },
        degree: { type: String, required: true, trim: true },
        institution: { type: String, required: true, trim: true },
        status: { type: String, trim: true, default: "" },
        period: { type: String, trim: true, default: "" },
        score: { type: String, trim: true, default: "" },
        highlight: { type: Boolean, default: false },
        details: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const certificationSchema = new mongoose.Schema(
    {
        id: { type: String, required: true, trim: true },
        title: { type: String, required: true, trim: true },
        issuer: { type: String, required: true, trim: true },
        period: { type: String, trim: true, default: "" },
        status: { type: String, trim: true, default: "Completed" },
        mode: { type: String, trim: true, default: "" },
        description: { type: String, trim: true, default: "" },
    },
    { _id: false }
);

const portfolioSchema = new mongoose.Schema(
    {
        singletonKey: {
            type: String,
            default: "main",
            unique: true,
        },
        personalInfo: {
            fullName: { type: String, required: true, trim: true },
            shortLogo: { type: String, trim: true, default: "DS" },
            title: { type: String, required: true, trim: true },
            subtitle: { type: String, trim: true, default: "" },
            email: { type: String, required: true, trim: true },
            github: { type: String, trim: true, default: "" },
            linkedin: { type: String, trim: true, default: "" },
            location: { type: String, trim: true, default: "" },
            status: { type: String, trim: true, default: "" },
            availabilityBadge: {
                type: String,
                trim: true,
                default: "MCA Student • Open to Entry-Level Full Stack Roles",
            },
            educationBadge: {
                type: String,
                trim: true,
                default: "BCA Graduate (2025) & Pursuing MCA (MJU)",
            },
            resumePath: {
                type: String,
                trim: true,
                default: "/Deepak_Singh_Resume.pdf",
            },
            resumeFileName: {
                type: String,
                trim: true,
                default: "Deepak_Singh_Full_Stack_Developer_Resume.pdf",
            },
            heroIntro: { type: String, trim: true, default: "" },
            aboutParagraphs: [{ type: String, trim: true }],
            targetRoles: [{ type: String, trim: true }],
        },
        skillCategories: [skillCategorySchema],
        experiences: [experienceSchema],
        educationList: [educationSchema],
        certifications: [certificationSchema],
    },
    {
        timestamps: true,
    }
);

const Portfolio = mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;
