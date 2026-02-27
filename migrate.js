import mongoose from "mongoose";
import dotenv from "dotenv";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";

import Navbar from "./models/navbar.js";
import Hero from "./models/hero.js";
import About from "./models/about.js";
import ServiceSection from "./models/services.js";
import ProjectSection from "./models/projects.js";
import TestimonialSection from "./models/testimonials.js";
import Contact from "./models/contact.js";
import Footer from "./models/footer.js";

dotenv.config();

// Configure Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

const GITHUB_RAW_BASE = "https://raw.githubusercontent.com/Sandeepsharmawagle/CODENEP/f9f542c6f5a52a8f550da286433b5d63b6c5e63e/CODENEP/backend";

const uploadImageToCloudinary = async (imagePath, folder) => {
    if (!imagePath) return imagePath;

    // If it's already a full URL (not from our local /uploads/), return it
    if (imagePath.startsWith("http") && !imagePath.includes("localhost")) {
        return imagePath;
    }

    // Construct the raw GitHub URL for the image
    // The path in JSON is usually like "/uploads/1740638102690.jpg"
    // We need to strip the leading slash if present
    const cleanPath = imagePath.startsWith("/") ? imagePath.slice(1) : imagePath;
    const imageUrl = `${GITHUB_RAW_BASE}/${cleanPath}`;

    try {
        console.log(`Uploading ${imageUrl} to Cloudinary folder: ${folder}...`);
        const result = await cloudinary.uploader.upload(imageUrl, { folder });
        return result.secure_url;
    } catch (error) {
        console.error(`Failed to upload image ${imagePath}:`, error.message);
        return imagePath; // Fallback to original
    }
};

const migrateData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected for Migration!");

        // 1. Navbar
        console.log("Migrating Navbar...");
        const { data: navbarData } = await axios.get(`${GITHUB_RAW_BASE}/data/navbar.json`);
        navbarData.logo = await uploadImageToCloudinary(navbarData.logo, "navbar");
        await Navbar.findOneAndUpdate({}, navbarData, { upsert: true, new: true });

        // 2. Hero
        console.log("Migrating Hero...");
        const { data: heroData } = await axios.get(`${GITHUB_RAW_BASE}/data/hero.json`);
        heroData.backgroundImage = await uploadImageToCloudinary(heroData.backgroundImage, "hero");
        await Hero.findOneAndUpdate({}, heroData, { upsert: true, new: true });

        // 3. About
        console.log("Migrating About...");
        const { data: aboutData } = await axios.get(`${GITHUB_RAW_BASE}/data/about.json`);
        aboutData.image = await uploadImageToCloudinary(aboutData.image, "about");
        await About.findOneAndUpdate({}, aboutData, { upsert: true, new: true });

        // 4. Services
        console.log("Migrating Services...");
        const { data: servicesData } = await axios.get(`${GITHUB_RAW_BASE}/data/services.json`);
        await ServiceSection.findOneAndUpdate({}, servicesData, { upsert: true, new: true });

        // 5. Projects
        console.log("Migrating Projects...");
        const { data: projectsData } = await axios.get(`${GITHUB_RAW_BASE}/data/projects.json`);
        for (let i = 0; i < projectsData.projects.length; i++) {
            let p = projectsData.projects[i];
            p.image = await uploadImageToCloudinary(p.image, "projects");
            p.bannerImage = await uploadImageToCloudinary(p.bannerImage, "projects");
            p.aboutImage = await uploadImageToCloudinary(p.aboutImage, "projects");
            if (p.gallery) {
                for (let j = 0; j < p.gallery.length; j++) {
                    p.gallery[j] = await uploadImageToCloudinary(p.gallery[j], "projects");
                }
            }
            if (p.floorPlans) {
                for (let j = 0; j < p.floorPlans.length; j++) {
                    p.floorPlans[j].image = await uploadImageToCloudinary(p.floorPlans[j].image, "projects");
                }
            }
        }
        await ProjectSection.findOneAndUpdate({}, projectsData, { upsert: true, new: true });

        // 6. Testimonials
        console.log("Migrating Testimonials...");
        const { data: testimonialsData } = await axios.get(`${GITHUB_RAW_BASE}/data/testimonials.json`);
        for (let i = 0; i < testimonialsData.testimonials.length; i++) {
            testimonialsData.testimonials[i].image = await uploadImageToCloudinary(testimonialsData.testimonials[i].image, "testimonials");
        }
        await TestimonialSection.findOneAndUpdate({}, testimonialsData, { upsert: true, new: true });

        // 7. Contact
        console.log("Migrating Contact...");
        const { data: contactData } = await axios.get(`${GITHUB_RAW_BASE}/data/contact.json`);
        await Contact.findOneAndUpdate({}, contactData, { upsert: true, new: true });

        // 8. Footer
        console.log("Migrating Footer...");
        const { data: footerData } = await axios.get(`${GITHUB_RAW_BASE}/data/footer.json`);
        await Footer.findOneAndUpdate({}, footerData, { upsert: true, new: true });


        console.log("Migration Complete! All JSON data and images have been transferred to MongoDB and Cloudinary.");
        process.exit(0);
    } catch (error) {
        console.error("Migration Failed:", error);
        process.exit(1);
    }
};

migrateData();
