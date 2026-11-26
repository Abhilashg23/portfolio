import { atomName, social } from './profile';
import { research } from './publications';

export type ProjectVisual = 'lms' | 'board' | 'network' | [string, string, string];

type Project = {
  slug: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  stack: string[];
  sections: [string, string][];
  href?: string;
  visual: ProjectVisual;
};

export const projects: Project[] = [
  {
    slug: 'aws-lms-deployment', title: 'AWS LMS Deployment', category: 'Cloud infrastructure · DevOps', status: 'Internship deployment',
    summary: 'Deployed and maintained a Django learning management system on AWS, with a focus on reliable delivery, access configuration and troubleshooting.',
    stack: ['AWS', 'EC2', 'Django', 'PostgreSQL', 'Nginx'], visual: 'lms',
    sections: [
      ['Problem and objectives', 'The learning management system needed a repeatable way to run on AWS and a practical approach to diagnosing application, access and database failures.'],
      ['My contribution', 'At ' + atomName + ' I configured AWS and Linux resources, set up Nginx and Gunicorn, integrated PostgreSQL and supported deployment and maintenance.'],
      ['Architecture and implementation', 'Nginx proxies inbound requests to Gunicorn, which serves Django on a Linux EC2 host. Django connects to PostgreSQL, and the wider deployment uses S3 and IAM. The diagram shows the application flow at a conceptual level.'],
      ['Troubleshooting and security', 'I investigated authentication and database failures and supported access configuration. Narrow permissions and separate credential management are important controls for this architecture.'],
      ['Testing and results', 'Deployment and maintenance involved troubleshooting the running application. Useful release checks include sign-in, database connectivity and static or media asset access. The LMS ran on AWS during the internship.'],
      ['Limitations and next steps', 'Client topology, configuration and performance figures are private. A documented smoke test and deployment rollback drill would make future releases easier to validate.'],
    ],
  },
  {
    slug: 'careeros', title: 'CareerOS', category: 'Software engineering', status: 'In development',
    summary: 'A private workspace for tracking job applications, follow-ups and progress across table and Kanban views.',
    stack: ['Application tracking', 'Responsive UI', 'Automated testing', 'Codex'], visual: 'board',
    sections: [
      ['Problem and objectives', 'Application details, recruiter contacts and follow-ups are easy to lose across spreadsheets and email. CareerOS brings application state and next actions into one workspace.'],
      ['My contribution', 'I worked on the application workflows and responsive interface, using Codex during development and reviewing generated changes before running relevant checks.'],
      ['Architecture and implementation', 'Table and Kanban views represent the same application records and statuses. Search, filters, notes, follow-ups and status history support day-to-day tracking. Archive and restore offer a reversible path for inactive records.'],
      ['Security and validation', 'Job records and recruiter information are private. Public illustrations use generic examples. Local validation and automated tests cover application workflows, with status changes and archive restoration as important regression cases.'],
      ['Results and limitations', 'The project has been implemented and tested locally. An image security gate is blocking production deployment.'],
      ['Next steps', 'Resolve the image security gate and repeat build, workflow and deployment checks before considering a production release.'],
    ],
  },
  {
    slug: 'smart-campus', title: 'AI-Powered University Assistant and Smart Campus Monitoring', category: 'AI · Backend Engineering · Cybersecurity', status: 'MCA capstone',
    summary: 'A university information assistant and campus monitoring prototype with faculty availability, role-based access and attendance-related workflows.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Gemini API', 'OpenCV'], visual: ['Campus query', 'Flask + Gemini', 'Response'],
    sections: [
      ['Problem and objectives', 'The capstone explored a common interface for university questions and campus workflows. The team combined information retrieval, a chatbot and computer vision experiments.'],
      ['My contribution', 'I contributed to backend development, database integration, security implementation, user interface development and testing.'],
      ['Architecture and implementation', 'A Flask backend integrates PostgreSQL and a Gemini-backed assistant. OpenCV supports the computer vision experiments separately from the university query flow.'],
      ['Security and validation', 'Role-based access limits which workflows users can reach. Useful checks include access boundaries, incomplete data and unavailable AI services. Face-related data warrants consent, collection limits and a clear retention policy.'],
      ['Results and next steps', 'The capstone produced a prototype. A next step would be to document evaluation scenarios and assess privacy safeguards before a real-world pilot.'],
    ],
  },
  {
    slug: 'firewall-configuration', title: 'Firewall Configuration Web Application', category: 'Cybersecurity · Linux Automation', status: 'Academic project',
    summary: 'A Flask interface for configuring Linux UFW rules with a more consistent workflow.',
    stack: ['Python', 'Flask', 'Linux UFW'], visual: ['Rule form', 'Flask', 'Linux UFW'], href: social.GitHub + '/firewall_app',
    sections: [
      ['Problem and objectives', 'Manual firewall changes are easy to mistype. The project explores a web workflow for managing common UFW rules.'],
      ['Contribution and architecture', 'I developed the Flask interface and integrated Linux firewall operations. The form collects rule parameters and passes them to the backend for validation and UFW integration.'],
      ['Security and testing', 'Firewall changes require careful privilege handling, validation and control over permitted operations. Important test cases include invalid input, command failures and preserving management access after a rule change.'],
      ['Results and next steps', 'The prototype demonstrates web-based rule management. A dry-run preview, change audit trail and restricted service privileges are future improvements.'],
    ],
  },
  {
    slug: 'vehicle-routing-research', title: 'Vehicle Routing Problem Research', category: 'Machine Learning · Optimisation · Research', status: 'Open-access preprint',
    summary: 'Regression modelling for early prediction of genetic algorithm outcomes in vehicle routing.',
    stack: ['Python', 'Regression', 'Ensemble learning', 'SHAP'], visual: ['GA outcomes', 'Regression', 'SHAP analysis'], href: research.href,
    sections: [
      ['Problem and objectives', 'Genetic algorithms can be computationally expensive to run to completion. This research explores early estimates of optimisation outcomes to support routing decisions.'],
      ['Contribution and implementation', 'I co-authored the study with Lakshmi K. R. The work extends OpReMaL by evaluating regression and ensemble models against optimisation outcomes.'],
      ['Evaluation and explainability', 'The research considers residuals, feature importance and SHAP values to understand model behaviour. Reproducible data splits are important to avoid leakage between related optimisation runs.'],
      ['Results and limitations', 'An open-access preprint documents the approach. Further evaluation across routing instances and optimisation settings would help establish how well it generalises.'],
    ],
  },
  {
    slug: 'drone-network-security', title: 'IoT Security Research — Drone Network Vulnerability Analysis',
    category: 'IoT Security · Network Security · Security Research', status: 'Research project', visual: 'network',
    summary: 'Analysed Ryze Tello network traffic with Wireshark and identified an unauthenticated, plaintext command channel.',
    stack: ['Python', 'UDP', 'Wireshark', 'Netcat'],
    sections: [
      ['Scope', 'This project examined the trust boundary between a Ryze Tello drone and its controller in an authorised research setting.'],
      ['My contribution', 'I captured network traffic and reviewed packet metadata and protocol behaviour in Wireshark to assess how the device handled command traffic.'],
      ['Finding', 'The observed command channel used plaintext UDP and lacked application-layer authentication. The finding concerns the device and setup examined in this project.'],
      ['Defensive considerations', 'Keep device control on a trusted network segment, limit access to that segment, and monitor for unexpected control traffic. Authenticated command handling would make controller identity verifiable.'],
    ],
  },
  {
    slug: 'planetary-defense-early-warning', title: 'Planetary Defense Early Warning System',
    category: 'Applied machine learning · Internship', status: 'Internship project',
    summary: 'A machine learning internship project that brought data preparation and model development together with a Flask interface.',
    stack: ['Python', 'TensorFlow', 'Flask'], visual: ['Prepared data', 'TensorFlow model', 'Flask interface'],
    sections: [
      ['Project overview', 'I worked on the Planetary Defense Early Warning System during my internship at Hrutha Technologies.'],
      ['My contribution', 'I prepared data, developed prediction models and integrated them with a Flask interface and backend API.'],
      ['Model development', 'I explored feature engineering and hyperparameter tuning as part of model development. The conceptual diagram shows the flow from prepared data through model inference to the application interface.'],
    ],
  },
  { slug: 'talentiq', title: 'TalentIQ', category: 'Backend Engineering · Applied ML', status: 'Project archive', summary: 'A recruitment analytics application with résumé parsing and candidate analysis.', stack: ['Flask', 'MySQL', 'Scikit-learn'], href: social.GitHub + '/TalentIQ', visual: ['Résumé', 'Flask processing', 'Candidate analysis'], sections: [['Application workflow', 'The archived recruitment analytics application combines résumé parsing with candidate analysis. Its public repository provides the project materials.']] },
  { slug: 'leaf-disease-detection', title: 'Leaf Disease Detection System', category: 'Machine Learning · Computer Vision', status: 'Academic project', summary: 'Developed a TensorFlow CNN for leaf image classification and connected the trained model to a Flask interface for application-level predictions.',
    stack: ['Python', 'TensorFlow', 'CNN', 'Flask'], visual: ['Leaf image', 'TensorFlow CNN', 'Predicted class'], href: social.GitHub + '/leaf-disease-detection',
    sections: [
      ['Objective', 'Classify leaf images through a simple application interface.'],
      ['Implementation', 'I trained a convolutional neural network and integrated model inference into Flask. The interface accepts a leaf image and displays the predicted class.'],
      ['Evaluation', 'The project repository records 91.34% training accuracy and 89.21% validation accuracy for InceptionV3. The held-out split, class distribution and evaluation protocol need further documentation before these figures can support a broader performance claim.'],
    ],
  },
  { slug: 'edu-morph', title: 'Edu-Morph', category: 'Software Engineering · Hackathon', status: 'Hackathon project', summary: 'An adaptive learning prototype built at SRUJANA 2025.', stack: ['Flask', 'Machine learning', 'JavaScript'], href: social.GitHub + '/Srujana_hackathon_Edu-Morph', visual: ['Learning input', 'Adaptive logic', 'Learning view'], sections: [['Hackathon prototype', 'The SRUJANA 2025 project explored adaptive learning using Flask, machine learning and JavaScript.']] },
  { slug: 'iot-smart-home', title: 'IoT Smart Home', category: 'Internet of Things', status: 'Project record', summary: 'A project exploring connected devices in a smart home setting.', stack: [], visual: ['Connected device', 'Home network', 'Home workflow'], sections: [['Project scope', 'The project explored connected devices in a smart home setting. The diagram illustrates the concept at a high level.']] },
  { slug: 'ipl-sparse-matrix', title: 'Sparse Matrix for IPL Data', category: 'Software Engineering · Data Structures', status: 'Academic project', summary: 'A linked-list sparse matrix implementation in Java for IPL data.', stack: ['Java', 'Data structures'], href: social.GitHub + '/Linked_List_DSA', visual: ['IPL data', 'Java linked list', 'Sparse matrix'], sections: [['Data representation', 'The Java implementation uses a linked-list representation for sparse IPL data rather than a dense matrix.']] },
];

export const projectPath = (slug: string) => '/projects/' + slug + '/';

const featuredOrder = ['aws-lms-deployment', 'careeros', 'smart-campus', 'firewall-configuration', 'drone-network-security', 'planetary-defense-early-warning', 'vehicle-routing-research'];
export const featuredProjects = featuredOrder.flatMap(slug => projects.filter(project => project.slug === slug));
