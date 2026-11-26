export const research = {
  title: 'Enhanced Regression Modeling for Short-Time Prediction of Genetic Algorithm Outcomes in Vehicle Routing Problems',
  authors: ['Abhilash G', 'Lakshmi K. R.'],
  affiliation: 'School of Engineering, MCA Department, Chanakya University, Bengaluru, India',
  date: '2025-06-28',
  label: 'Zenodo open-access preprint · v1.0',
  doi: '10.5281/zenodo.15763791',
  href: 'https://doi.org/10.5281/zenodo.15763791',
  record: 'https://zenodo.org/records/15763791',
  allVersions: 'https://doi.org/10.5281/zenodo.15763790',
  description: 'This research explores how regression models can predict genetic algorithm outcomes early in vehicle routing problems. It extends OpReMaL through ensemble learning, residual analysis, feature importance and SHAP explainability.',
  keywords: ['Vehicle routing', 'Genetic algorithms', 'Regression', 'OpReMaL', 'Ensemble learning', 'SHAP'],
};

type Article = { title: string; date: string; category: string; description: string; href?: string };
export const articles: Article[] = [
  { title: 'Log4j: The Little Bug with a Big Bite', date: '2025-03-28', category: 'Cybersecurity · Software Vulnerabilities', description: 'An accessible look at Log4Shell, its impact on the wider software ecosystem and the lessons it offers for dependency maintenance.', href: 'https://medium.com/system-weakness/log4j-the-little-bug-with-a-big-bite-7ea2a800b569' },
  { title: 'The Hidden Danger of ChatGPT: Fake Aadhaar Cards & Identity Theft', date: '2025-04-06', category: 'AI Security · Digital Identity', description: 'An exploration of the security and privacy risks associated with AI-generated fake identity documents.' },
  { title: 'What Is a Cookie? What You Need to Know Before Clicking ‘Accept’', date: '2025-03-28', category: 'Web Security · Privacy', description: 'An introduction to browser cookies and their implications for online privacy.' },
];

export const publication = 'https://medium.com/system-weakness';
