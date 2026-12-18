const mongoose = require('mongoose');

const Profile = new mongoose.Schema(
  {
    name: String,
    title: String,
    tagline: String,
    photo: String,
    links: {
      resume: String,
      lor: String,
      email: String,
      linkedin: String,
      github: String,
    },
    about: {
      who: [String],
      degree: String,
      rank: String,
      whatIBuild: [{ label: String, text: String }],
      philosophy: String,
      interests: [String],
    },
    experience: [
      { period: String, role: String, org: String, unit: String, description: String },
    ],
    education: [
      { degree: String, field: String, institute: String, years: String, score: String },
    ],
    projects: [
      { title: String, description: String, tags: [String], code: String, demo: String },
    ],
    skills: [{ category: String, items: [String] }],
    certifications: [{ title: String, issuer: String, link: String }],
    responsibilities: [
      { period: String, role: String, org: String, unit: String, tag: String, description: String },
    ],
    achievements: [{ title: String, subtitle: String }],
    contact: {
      academicEmail: String,
      personalEmail: String,
      address: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', Profile);
