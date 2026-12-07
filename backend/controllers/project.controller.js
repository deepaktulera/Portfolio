import Project from "../models/Project.model.js";

export async function getProjects(_req, res) {
    try {
        const projects = await Project.find({}).sort({ order: 1, createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: projects,
        });
    } catch (error) {
        console.error("Get Projects Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

export async function addProject(req, res) {
    try {
        const {
            title,
            category,
            statusBadge,
            description,
            tags,
            features,
            plannedFeatures,
            githubLink,
            liveLink,
            featured,
            order,
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required",
            });
        }

        const count = await Project.countDocuments();

        const project = await Project.create({
            title,
            category: category || "Full Stack MERN Application",
            statusBadge: statusBadge || "Implemented",
            description,
            tags: Array.isArray(tags) ? tags : [],
            features: Array.isArray(features) ? features : [],
            plannedFeatures: Array.isArray(plannedFeatures) ? plannedFeatures : [],
            githubLink: githubLink || "",
            liveLink: liveLink || "",
            featured: typeof featured === "boolean" ? featured : true,
            order: typeof order === "number" ? order : count + 1,
        });

        return res.status(201).json({
            success: true,
            message: "Project added successfully",
            data: project,
        });
    } catch (error) {
        console.error("Add Project Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

export async function updateProject(req, res) {
    try {
        const { id } = req.params;

        const {
            title,
            category,
            statusBadge,
            description,
            tags,
            features,
            plannedFeatures,
            githubLink,
            liveLink,
            featured,
            order,
        } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required",
            });
        }

        const project = await Project.findByIdAndUpdate(
            id,
            {
                title,
                ...(category !== undefined && { category }),
                ...(statusBadge !== undefined && { statusBadge }),
                description,
                tags: Array.isArray(tags) ? tags : [],
                ...(features !== undefined && { features }),
                ...(plannedFeatures !== undefined && { plannedFeatures }),
                ...(githubLink !== undefined && { githubLink }),
                ...(liveLink !== undefined && { liveLink }),
                ...(featured !== undefined && { featured }),
                ...(order !== undefined && { order }),
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project,
        });
    } catch (error) {
        console.error("Update Project Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error!",
        });
    }
}

export async function deleteProject(req, res) {
    try {
        const { id } = req.params;

        const project = await Project.findById(id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found",
            });
        }

        await project.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Project deleted successfully",
        });
    } catch (error) {
        console.error("Delete Project Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
