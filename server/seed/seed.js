require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const Profile = require('../models/Profile');

// Content below is taken from Bandi Srinivas's resume.
// Education is unchanged. Resume, LOR and project code links are still placeholders ('#').
const data = {
  name: 'Bandi Srinivas',
  title: 'M.Tech CSE Student at JNTUH',
  tagline: 'Turning data into simple, useful solutions.',
  photo: '/assets/bandi_srinivas.jpg',
  links: {
    resume: '#',
    lor: '#',
    email: 'bandisrinivasgoud952@gmail.com',
    linkedin: 'https://www.linkedin.com/in/bandi-srinivas-901541384',
    github: 'https://github.com/Srinu-2003',
  },
  about: {
    who: [
      'I am an M.Tech Computer Science student at Jawaharlal Nehru Technological University Hyderabad, with a strong base in Machine Learning and Deep Learning.',
      'I like working with data: collecting it, cleaning it, and building models that help make better decisions. I enjoy taking an idea from a rough concept to a working application, such as a forensic face sketch recognition platform.',
    ],
    degree: 'M.Tech Computer Science',
    rank: 'B.Tech CSE Batch Topper (CGPA 8.73/10)',
    whatIBuild: [
      { label: 'Computer Vision', text: 'Face sketch recognition, ship detection' },
      { label: 'ML Classification', text: 'Star, galaxy and quasar classification' },
      { label: 'Web Platforms', text: 'Flask apps with MySQL and secure login' },
      { label: 'Generative AI', text: 'LLMs, RAG, AI agents, LangChain' },
    ],
    philosophy:
      'I want to understand why a model works, not just that it works. I like testing ideas on real data and measuring the results honestly.',
    interests: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Generative AI',
      'Data Science',
    ],
  },
  experience: [
    {
      period: 'December 2024 - January 2025',
      role: 'Data Science Intern',
      org: "National Institute of Technical Teachers' Training and Research (NITTTR)",
      unit: 'Kolkata, India',
      description:
        'Worked on Star, Galaxy and Quasar classification, a multi-class machine learning problem on astronomical data. Built Random Forest, SVM and Logistic Regression models using spectral and photometric data, and reached 97.8% accuracy with Random Forest. Cleaned the data (missing values, feature scaling) and used PCA for dimensionality reduction, which improved model performance by 5.6% over the baseline.',
    },
    {
      period: '2024',
      role: 'SPARC Internship - Deep Learning for Semiconductor Applications',
      org: 'Indian Institute of Technology Hyderabad',
      unit: 'SPARC Internship Program',
      description:
        'Built and tested deep learning models in TensorFlow for prediction and classification tasks on semiconductor data, reaching 95.2% test accuracy. Handled data preprocessing, feature engineering and model tuning, which improved prediction accuracy by 7.3% over the baseline.',
    },
  ],
  education: [
  {
    degree: 'Post Graduation',
    field: 'M.Tech - Computer Science',
    institute: 'Jawaharlal Nehru Technological University Hyderabad',
    years: '2025 - 2027',
    score: 'Percentage: 88.80% til now'
  },
  {
    degree: 'Graduation',
    field: 'B.Tech - Computer Science',
    institute: 'Mahatma Gandhi University, Telangana',
    years: '2021 - 2025',
    score: 'Percentage: 86.50%'
  },
  {
    degree: 'Intermediate',
    field: 'Senior Secondary (12th)-MPC',
    institute: 'Sri Chaitanya Junior College',
    years: '2019 - 2021',
    score: 'Percentage: 95.20%'
  },
  {
    degree: 'Matriculation',
    field: ' Secondary school certificate (10th)',
    institute: 'ZPHS Modugulagudem',
    years: '2018 - 2019',
    score: 'Percentage: 85.00%'
  }
],
  projects: [
    { title: 'FaceTrace: Forensic Face Sketch Construction and Recognition (M.Tech Mini Project)', description: 'Built a web platform that helps forensic investigators generate face sketches and automatically match suspects. Used OpenCV, GAN-based models for photo-to-sketch conversion, and CNN similarity matching, reaching 85% Rank-10 matching accuracy. Added a MySQL database with role-based login to keep criminal records secure and private. Guide: Prof. Dr. O. B. V. Ramanaiah.', tags: ['Python', 'OpenCV', 'GAN', 'CNN', 'MySQL'], code: '#' },
    { title: 'Improving Classification of Asphalt Cracks After Earthquake', description: 'Built a deep learning system that classifies earthquake-caused cracks in asphalt roads using CNN models. Collected a custom image dataset from highways in earthquake-hit areas. Reached 92.85% accuracy and a 90.1% F1-score. Guide: Asst. Prof. A. Rajeshwari.', tags: ['Python', 'CNN', 'Deep Learning'], code: '#' },
    { title: 'Ship Detection from Satellite Images', description: 'Built a CNN-based object detection model that finds ships in high-resolution satellite images. Evaluated it with precision, recall and IoU, and reached 91.4% mAP and 89.2% F1-score across different weather and sea conditions. Guide: Asst. Prof. M. Jyothi Rani.', tags: ['Python', 'CNN', 'Object Detection', 'TensorFlow'], code: '#' },
    { title: 'Star, Galaxy and Quasar Classification', description: 'Classified astronomical objects using spectral and photometric data. Compared Random Forest, SVM and Logistic Regression, and reached 97.8% accuracy with Random Forest. Used PCA to improve results by 5.6% over the baseline.', tags: ['Python', 'Scikit-learn', 'PCA', 'Random Forest'], code: '#' },
  ],
  skills: [
    { category: 'Programming Languages', items: ['Python', 'Java', 'C', 'SQL', 'JavaScript'] },
    { category: 'Frameworks & Web', items: ['Flask', 'Streamlit', 'HTML', 'CSS'] },
    { category: 'AI / ML', items: ['Machine Learning', 'Deep Learning', 'TensorFlow & Keras', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Hugging Face Transformers'] },
    { category: 'Generative AI', items: ['Large Language Models', 'RAG', 'AI Agents', 'MCP', 'LangChain'] },
    { category: 'Databases', items: ['MySQL', 'MongoDB'] },
    { category: 'Tools & Cloud', items: ['Git & GitHub', 'Docker', 'VS Code', 'Jupyter & Google Colab', 'Linux (basic)', 'AWS (basic)', 'GitHub Actions'] },
  ],
  certifications: [
    { title: 'Code Unnati 3.0 - 60-Day Training (ML, DL, Computer Vision, AI)', issuer: 'Edunet Foundation', link: '#' },
    { title: 'Data Science & Scientific Computing Workshop', issuer: 'ISRO, NIT Rourkela', link: '#' },
    { title: 'Python Foundation Certification', issuer: 'Infosys Springboard', link: '#' },
    { title: 'Python Programming & OOP', issuer: 'Python Institute & CISCO', link: '#' },
    { title: 'INUP-i2i Workshop on Nanofabrication and Characterization', issuer: 'IIT Kharagpur', link: '#' },
  ],
  responsibilities: [
    {
      period: '2021 - 2025',
      role: 'Volunteer',
      org: 'Telangana Police Outreach Programs',
      unit: '"Stand With Her" and "Coffee with a Cop"',
      tag: 'Community',
      description:
        'Volunteered in the "Stand With Her" awareness campaign and the "Coffee with a Cop" community outreach program organized by the Telangana Police. Also took part in college-level cultural and extracurricular activities, building teamwork and communication skills.',
    },
    {
      period: '2025',
      role: 'Invited Speaker',
      org: 'ISRO',
      unit: 'Technical Talk',
      tag: 'Talk',
      description:
        'Gave an invited talk on "Quantum Computation using High-Performance Computers". Other technical seminars: Google\'s TPU supercomputers (TPU v2 to Ironwood), blockchain with machine learning, and wireless sensor networks.',
    },
  ],
  achievements: [
    { title: 'B.Tech (CSE) Batch Topper, CGPA 8.73/10', subtitle: 'Mahatma Gandhi University, Telangana (2025)' },
    { title: 'NSP Merit Scholarship (Rs. 10,000 per year)', subtitle: 'Received for four consecutive years' },
    { title: 'NMMS Scholarship (Rs. 30,000)', subtitle: 'National Means-cum-Merit Scholarship (2016)' },
    { title: 'First Rank in SSC (Class X) at school level', subtitle: 'Merit Award of Rs. 11,000' },
    { title: 'Runner-up, Inter-College Cricket Tournament', subtitle: 'Represented Mahatma Gandhi University, Telangana' },
  ],
  contact: {
    academicEmail: '25011d0524@jntuhceh.ac.in',
    personalEmail: 'bandisrinivasgoud952@gmail.com',
    phone: '+91 7671883979',
    address: 'Hyderabad, Telangana',
  },
};

(async () => {
  if (!process.env.MONGODB_URI) {
    console.error('Missing MONGODB_URI in server/.env');
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Profile.deleteMany({});
    await Profile.create(data);
    console.log('Seeded profile for', data.name);
  } catch (e) {
    console.error('Seed failed:', e.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
