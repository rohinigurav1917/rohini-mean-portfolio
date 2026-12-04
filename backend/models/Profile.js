const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: String,
  firstName: String,
  lastName: String,
  photoUrl: String,
  roles: [String],
  heroDesc: String,
  aboutSub: String,
  aboutBio1: String,
  aboutBio2: String,
  dob: String,
  location: String,
  fullAddress: String,
  languages: String,
  phone: String,
  email: String,
  linkedin: String,
  github: String,
  experience: [
    {
      duration: String,
      title: String,
      company: String,
      points: [String]
    }
  ],
  education: [
    {
      periodAndScore: String,
      degree: String,
      institution: String
    }
  ],
  certifications: [
    {
      title: String,
      issuer: String,
      icon: String,
      isAchievement: Boolean
    }
  ],
  skills: {
    languages: [{ name: String, level: Number }],
    web: [{ name: String, level: Number }],
    databasesAndTools: [{ name: String, level: Number }],
    coreConcepts: [String]
  },
  projects: [
    {
      title: String,
      description: String,
      icon: String,
      tech: [String],
      githubUrl: String,
      liveUrl: String,
      featured: Boolean
    }
  ]
});

module.exports = mongoose.model('Profile', ProfileSchema);