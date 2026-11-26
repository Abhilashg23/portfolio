export const basePath = '/portfolio';
export const origin = 'https://abhilashg23.github.io';
export const url = (path: string = '/') => origin + basePath + path;
export const asset = (path: string) => basePath + path;

export const profile = {
  name: 'Abhilash G',
  location: 'Bengaluru, India',
  positioning: 'Cloud & Security Engineer | AWS | DevOps | Cybersecurity',
  focus: 'Cloud Engineering · DevOps · SRE · Cybersecurity',
  headline: 'Building secure, scalable and reliable systems.',
  introduction: 'MCA Cybersecurity graduate with hands-on experience in AWS infrastructure, backend engineering and application deployment. I enjoy building secure, reliable systems and solving technical challenges across cloud computing, software engineering and cybersecurity.',
  relocation: 'Open to domestic and international opportunities.',
  email: 'abhilashg9113@gmail.com',
  cgpa: '8.20',
  graduation: '2026',
};

export const social = {
  GitHub: 'https://github.com/Abhilashg23',
  LinkedIn: 'https://www.linkedin.com/in/abhilashg23/',
  Medium: 'https://medium.com/@abhilashg9113',
  LeetCode: 'https://leetcode.com/u/AbhilashG23/',
  Email: 'mailto:' + profile.email,
};

export const resume = asset('/resume/Abhilash_G_Resume_2026.pdf');

export const education = [
  { title: 'Master of Computer Applications', institution: 'School of Engineering, Chanakya University · Bengaluru', period: 'October 2024 – June 2026', detail: 'Cybersecurity · Graduated · CGPA 8.20/10 · Convocation 12 November 2026' },
  { title: 'Bachelor of Computer Applications', institution: 'Government Science College (Autonomous), Hassan · University of Mysore', period: 'November 2021 – April 2024', detail: 'Graduated' },
];

export const atomName = "aTom Trains";

export const experience = [
  { role: 'Technical Intern', organisation: atomName, location: 'Bengaluru, India', period: 'March–June 2026', contribution: 'Deployed and maintained a Django learning management system on AWS. Configured Linux, Nginx and Gunicorn, integrated PostgreSQL, and investigated authentication, database and application failures. Supported cloud access configuration and gained exposure to deployment automation.', tools: ['EC2', 'S3', 'IAM', 'Linux', 'Django', 'PostgreSQL', 'Nginx', 'Gunicorn', 'Git'] },
  { role: 'Project Intern', organisation: 'Hrutha Technologies', location: 'Hassan, Karnataka', period: 'January–June 2024', contribution: 'Worked on the Planetary Defense Early Warning System. Prepared data, developed prediction models and integrated them with a Flask interface and backend API. Explored feature engineering and hyperparameter tuning.', tools: ['Python', 'TensorFlow', 'Flask', 'Data processing'] },
];

type SkillGroup = { title: string; level: string; skills: string[] };
export const skills: SkillGroup[] = [
  { title: 'Cloud & infrastructure', level: 'Hands-on', skills: ['AWS', 'EC2', 'S3', 'IAM', 'Linux', 'Nginx', 'Gunicorn', 'Git', 'GitHub', 'Application deployment', 'Troubleshooting'] },
  { title: 'Programming & backend', level: 'Hands-on', skills: ['Python', 'Java', 'JavaScript', 'Bash', 'SQL', 'Django', 'Flask', 'REST APIs', 'Authentication', 'PostgreSQL'] },
  { title: 'Machine learning', level: 'Projects and research', skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'YOLOv8', 'CNN', 'Regression', 'Feature engineering', 'SHAP'] },
  { title: 'Security', level: 'Projects and coursework', skills: ['Penetration testing fundamentals', 'Cloud security', 'Application security', 'Network security', 'Vulnerability assessment', 'Network analysis', 'Secure API design', 'Linux UFW', 'Wireshark', 'System hardening'] },
  { title: 'DevOps & platform tools', level: 'Exposure and continuing practice', skills: ['Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions', 'CI/CD', 'CloudWatch', 'Azure', 'RDS', 'Route 53', 'Lambda'] },
  { title: 'Frameworks & data stores', level: 'Exposure and continuing practice', skills: ['FastAPI', 'MySQL', 'MongoDB', 'SQLite', 'TypeScript'] },
];

type Course = { title: string; issuer: string; date?: string; href?: string };
export const courses: Course[] = [
  { title: 'Introduction to Offensive Security with AI', issuer: 'Red Team Leaders', date: 'February 2026', href: 'https://courses.redteamleaders.com/completion/5a2aee6f9c3f866c' },
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services', date: 'May 2026' },
  { title: 'Introduction to Security Principles in Cloud Computing', issuer: 'Google Cloud Skills Boost', date: 'May 2025', href: 'https://www.cloudskillsboost.google/public_profiles/edc94fa9-6c6b-47a1-afd9-3a98631261d6/badges/15670230' },
  { title: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'June 2025' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google · Coursera', date: '2025', href: 'https://www.coursera.org/account/accomplishments/verify/VDSTFSULR775' },
];

export const achievements = [
  { title: 'Coding Ninjas National Programming Contest', detail: 'All India Rank 1353 among more than 10,000 participants.' },
  { title: 'NASA Space Apps Challenge 2025', detail: 'Participated with Team Bit2Byte on Space Yatra.' },
  { title: 'SRUJANA 2025 · Chanakya University', detail: 'Participated in the university hackathon with the Edu-Morph adaptive learning project.' },
  { title: 'Bolt Hacks 2025', detail: 'Built the SinkedIn professional networking project during the hackathon.' },
  { title: 'Code for Bharat · Season 2', detail: 'Participated in the 2025 hackathon organised by Tech Masters India.' },
];

export const competencies = ['Cloud infrastructure', 'DevOps and deployment workflows', 'Backend and REST API development', 'Cloud and application security', 'Network security', 'System hardening', 'Production troubleshooting'];
export const coursework = ['Cloud Security', 'Ethical Hacking', 'Digital Forensics', 'Network Security', 'Secure Software Development', 'Machine Learning', 'Database Management Systems', 'Computer Networks', 'Operating Systems'];
export const languages = ['English · Fluent', 'Kannada · Advanced', 'Hindi · Intermediate', 'German · Beginner'];
