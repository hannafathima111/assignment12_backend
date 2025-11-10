import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/resumeDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ Resume API route
app.get("/api/resume", (req, res) => {
  const resumeData = {
    name: "Hanna Fathima",
    title: "Student",
    profile:
      "I’m a graduate in B.Voc Software Quality Assurance and Quality Control at MG University and now pursuing Postgraduation at Cochin University of Science and Technology.",
    contact: {
      phone: "9037755229",
      email: "hannafathima683@gmail.com",
      address: "Near Masjidul Hidaya, Thamaramukku, Manakkappady",
    },
    education: [
      {
        institution: "CUSAT",
        duration: "2025 - Present",
        course: "M.Voc Software Application Development",
      },
      {
        institution: "St. Xavier's College for Women Autonomous, Aluva",
        duration: "2022 - 2025",
        course: "B.Voc Software Quality Assurance and Quality Control",
      },
      {
        institution: "Islamiya College Mannam",
        duration: "2021 - 2022",
        course: "Higher Secondary Education",
      },
      {
        institution: "SNHSS Pullamkulam, North Paravur",
        duration: "2020",
        course: "High School",
      },
    ],
    languages: ["English", "Malayalam"],
    computerSkills: [
      "Coding in C, C++, Python, Java",
      "Spreadsheet",
      "Slide Presentation",
    ],
    workExperience: {
      companies:
        "Colligobrains Info Park Kakkanad, Ernakulam & KITES Kochi",
      years: "2023 & 2024",
      details:
        "Web application development in Flutter and Timetable website development.",
    },
  };

  res.json(resumeData);
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
