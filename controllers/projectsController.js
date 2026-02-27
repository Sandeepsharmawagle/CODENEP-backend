import ProjectSection from "../models/projects.js";
import { uploadToCloudinary } from "../utils/cloudinaryHelper.js";

/* ----------------------------------
   Get All Projects
---------------------------------- */
export const getProjectSection = async (req, res) => {
  try {
    const section = await ProjectSection.findOne();
    if (!section) return res.status(404).json({ success: false, message: "Projects not found" });
    res.status(200).json({ success: true, data: section });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ----------------------------------
   Get Single Project by ID
---------------------------------- */
export const getProjectById = async (req, res) => {
  try {
    const section = await ProjectSection.findOne();
    const project = section?.projects.find((p) => p.id === req.params.id);
    if (!project) return res.status(404).json({ success: false, message: "Project not found" });
    res.status(200).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ----------------------------------
   Add New Project (Admin)
---------------------------------- */
export const addProject = async (req, res) => {
  try {
    let section = await ProjectSection.findOne();
    if (!section) {
      section = await ProjectSection.create({
        sectionTitle: "Explore Properties",
        sectionSubtitle: "",
        projects: []
      });
    }

    const projectData = { ...req.body };

    // Generate a unique ID
    projectData.id = String(Date.now());

    // Handle file uploads
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "projects");
        if (file.fieldname === "image") projectData.image = result.secure_url;
        if (file.fieldname === "bannerImage") projectData.bannerImage = result.secure_url;
        if (file.fieldname === "aboutImage") projectData.aboutImage = result.secure_url;
        if (file.fieldname === "enquiryImage") projectData.enquiryImage = result.secure_url;
      }
    }

    // Parse arrays if sent as strings
    if (typeof projectData.amenities === "string") {
      try { projectData.amenities = JSON.parse(projectData.amenities); } catch { projectData.amenities = []; }
    }
    if (typeof projectData.gallery === "string") {
      try { projectData.gallery = JSON.parse(projectData.gallery); } catch { projectData.gallery = []; }
    }
    if (typeof projectData.floorPlans === "string") {
      try { projectData.floorPlans = JSON.parse(projectData.floorPlans); } catch { projectData.floorPlans = []; }
    }

    section.projects.push(projectData);
    await section.save();

    res.status(201).json({ success: true, message: "Project added successfully", data: projectData });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ----------------------------------
   Update Existing Project by ID (Admin)
---------------------------------- */
export const updateProject = async (req, res) => {
  try {
    const section = await ProjectSection.findOne();
    if (!section) return res.status(404).json({ success: false, message: "No project section found" });

    const projectIndex = section.projects.findIndex((p) => p.id === req.params.id);
    if (projectIndex === -1) return res.status(404).json({ success: false, message: "Project not found" });

    const updateData = { ...req.body };

    // Handle file uploads
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "projects");
        if (file.fieldname === "image") updateData.image = result.secure_url;
        if (file.fieldname === "bannerImage") updateData.bannerImage = result.secure_url;
        if (file.fieldname === "aboutImage") updateData.aboutImage = result.secure_url;
        if (file.fieldname === "enquiryImage") updateData.enquiryImage = result.secure_url;
      }
    }

    // Parse arrays
    if (typeof updateData.amenities === "string") {
      try { updateData.amenities = JSON.parse(updateData.amenities); } catch { /* keep existing */ }
    }
    if (typeof updateData.gallery === "string") {
      try { updateData.gallery = JSON.parse(updateData.gallery); } catch { /* keep existing */ }
    }
    if (typeof updateData.floorPlans === "string") {
      try { updateData.floorPlans = JSON.parse(updateData.floorPlans); } catch { /* keep existing */ }
    }

    // Merge with existing
    const existing = section.projects[projectIndex].toObject();
    section.projects[projectIndex] = { ...existing, ...updateData };
    await section.save();

    res.status(200).json({ success: true, message: "Project updated successfully", data: section.projects[projectIndex] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ----------------------------------
   Delete Project by ID (Admin)
---------------------------------- */
export const deleteProject = async (req, res) => {
  try {
    const section = await ProjectSection.findOne();
    if (!section) return res.status(404).json({ success: false, message: "No project section found" });

    const beforeCount = section.projects.length;
    section.projects = section.projects.filter((p) => p.id !== req.params.id);

    if (section.projects.length === beforeCount) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }

    await section.save();
    res.status(200).json({ success: true, message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* ----------------------------------
   Upsert Full Section (Legacy)
---------------------------------- */
export const upsertProjectSection = async (req, res) => {
  try {
    const section = await ProjectSection.findOneAndUpdate({}, req.body, { new: true, upsert: true, runValidators: true });
    res.status(200).json({ success: true, message: "Project section updated", data: section });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};