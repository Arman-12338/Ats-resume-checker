const SKILLS_DICTIONARY = [
  // Languages
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'golang', 'rust', 'php', 'swift', 'kotlin', 'scala', 'perl', 'r', 'dart', 'html', 'css', 'sql', 'nosql', 'bash', 'shell',
  // Frontend
  'react', 'react.js', 'reactjs', 'angular', 'angularjs', 'vue', 'vue.js', 'vuejs', 'svelte', 'next.js', 'nextjs', 'nuxt', 'nuxt.js', 'gatsby', 'redux', 'context api', 'zustand', 'mobx', 'tailwind', 'tailwindcss', 'bootstrap', 'material ui', 'mui', 'sass', 'less', 'webpack', 'vite', 'npm', 'yarn', 'pnpm',
  // Backend & API
  'node', 'node.js', 'nodejs', 'express', 'expressjs', 'nestjs', 'django', 'flask', 'fastapi', 'spring boot', 'spring', 'laravel', 'rails', 'ruby on rails', 'asp.net', 'net core', 'graphql', 'rest api', 'restful api', 'soap', 'grpc', 'websockets', 'apollo',
  // Database
  'mongodb', 'postgres', 'postgresql', 'mysql', 'redis', 'dynamodb', 'mariadb', 'sqlite', 'oracle', 'cassandra', 'elasticsearch', 'firebase', 'supabase', 'prisma', 'sequelize', 'mongoose',
  // DevOps & Cloud
  'aws', 'amazon web services', 'azure', 'gcp', 'google cloud', 'google cloud platform', 'docker', 'kubernetes', 'k8s', 'terraform', 'ansible', 'jenkins', 'github actions', 'ci/cd', 'cicd', 'nginx', 'apache', 'linux', 'serverless', 'lambda',
  // Concepts & Testing
  'git', 'github', 'gitlab', 'bitbucket', 'agile', 'scrum', 'kanban', 'jira', 'confluence', 'oop', 'object-oriented programming', 'mvc', 'microservices', 'tdd', 'test driven development', 'unit testing', 'integration testing', 'jest', 'cypress', 'selenium', 'playwright', 'mocha', 'chai',
  // Data & AI
  'machine learning', 'artificial intelligence', 'ai', 'ml', 'deep learning', 'nlp', 'natural language processing', 'data science', 'data analysis', 'pandas', 'numpy', 'scikit-learn', 'tensorflow', 'pytorch', 'keras', 'power bi', 'tableau', 'spark', 'hadoop',
  // Design & Soft Skills & Project Management
  'ui/ux', 'ui', 'ux', 'figma', 'adobe xd', 'sketch', 'responsive design', 'web accessibility', 'wcag', 'seo', 'security', 'oauth', 'jwt', 'auth0', 'sso', 'micro-frontend', 'system design', 'data structures', 'algorithms',
  'project management', 'product management', 'leadership', 'communication', 'teamwork', 'problem solving', 'collaboration', 'critical thinking', 'sdlc', 'saas'
];

// Helper to escape string for regex
const escapeRegex = (str) => str.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');

// Custom skill matching checking boundaries respecting +, #
const matchSkill = (text, skill) => {
  const escaped = escapeRegex(skill);
  // Matches the skill only if it is not immediately preceded or followed by other alphanumeric/+/#' chars
  const regex = new RegExp(`(?:^|[^a-zA-Z0-9+#])${escaped}(?:$|[^a-zA-Z0-9+#])`, 'gi');
  return regex.test(text);
};

/**
 * Main analysis function
 * @param {string} resumeText - Full text extracted from resume
 * @param {string} jobDescription - Job description text
 * @returns {object} Analysis results
 */
function analyzeResume(resumeText, jobDescription) {
  if (!resumeText) resumeText = '';
  if (!jobDescription) jobDescription = '';

  const cleanResume = resumeText.toLowerCase();
  const cleanJD = jobDescription.toLowerCase();

  // 1. Keyword Extraction from Job Description
  const skillMap = {
    'javascript': 'JavaScript',
    'typescript': 'TypeScript',
    'mongodb': 'MongoDB',
    'postgresql': 'PostgreSQL',
    'mysql': 'MySQL',
    'sqlite': 'SQLite',
    'mariadb': 'MariaDB',
    'github': 'GitHub',
    'gitlab': 'GitLab',
    'bitbucket': 'BitBucket',
    'tailwindcss': 'TailwindCSS',
    'github actions': 'GitHub Actions',
    'rest api': 'REST API',
    'restful api': 'RESTful API',
    'micro-frontend': 'Micro-Frontends',
    'system design': 'System Design',
    'data structures': 'Data Structures',
    'reactjs': 'React',
    'react.js': 'React',
    'nodejs': 'Node.js',
    'node.js': 'Node.js',
    'expressjs': 'Express',
    'nestjs': 'NestJS',
    'nextjs': 'Next.js',
    'next.js': 'Next.js',
    'vuejs': 'Vue.js',
    'vue.js': 'Vue.js',
    'nuxt.js': 'Nuxt.js',
    'spring boot': 'Spring Boot',
    'ruby on rails': 'Ruby on Rails',
    'asp.net': 'ASP.NET',
    'net core': '.NET Core',
    'web accessibility': 'Web Accessibility',
    'responsive design': 'Responsive Design',
    'machine learning': 'Machine Learning',
    'artificial intelligence': 'Artificial Intelligence',
    'deep learning': 'Deep Learning',
    'natural language processing': 'Natural Language Processing',
    'data science': 'Data Science',
    'data analysis': 'Data Analysis',
    'scikit-learn': 'Scikit-Learn',
    'power bi': 'Power BI',
    'project management': 'Project Management',
    'product management': 'Product Management',
    'problem solving': 'Problem Solving',
    'critical thinking': 'Critical Thinking',
    'agile methodology': 'Agile Methodology',
    'amazon web services': 'Amazon Web Services',
    'google cloud': 'Google Cloud',
    'google cloud platform': 'Google Cloud Platform',
    'object-oriented programming': 'Object-Oriented Programming',
    'test driven development': 'Test-Driven Development',
    'unit testing': 'Unit Testing',
    'integration testing': 'Integration Testing',
    'ui/ux': 'UI/UX'
  };

  const extractedKeywords = [];
  SKILLS_DICTIONARY.forEach(skill => {
    if (matchSkill(cleanJD, skill)) {
      const formattedSkill = skillMap[skill] || skill
        .split(' ')
        .map(word => {
          if (['ui', 'ux', 'api', 'aws', 'gcp', 'sql', 'nosql', 'ci/cd', 'oop', 'mvc', 'tdd', 'ai', 'ml', 'nlp', 'jwt', 'sso', 'sdlc', 'saas'].includes(word)) {
            return word.toUpperCase();
          }
          if (word === 'c++') return 'C++';
          if (word === 'c#') return 'C#';
          return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(' ');
      
      extractedKeywords.push({
        raw: skill,
        display: formattedSkill
      });
    }
  });

  // 2. Keyword Matching
  const matchedSkills = [];
  const missingSkills = [];

  extractedKeywords.forEach(kw => {
    if (matchSkill(cleanResume, kw.raw)) {
      matchedSkills.push(kw.display);
    } else {
      missingSkills.push(kw.display);
    }
  });

  // Calculate base score
  const totalKeywords = extractedKeywords.length;
  let matchPercentage = totalKeywords > 0 
    ? Math.round((matchedSkills.length / totalKeywords) * 100) 
    : 0;

  // 3. Section Completeness Check
  const sections = [
    { name: 'Contact Info', keywords: ['email', 'phone', 'contact', 'address', 'linkedin', 'github'] },
    { name: 'Experience', keywords: ['experience', 'employment', 'work history', 'history', 'professional experience'] },
    { name: 'Education', keywords: ['education', 'degree', 'university', 'college', 'school', 'gpa'] },
    { name: 'Skills', keywords: ['skills', 'technologies', 'technical skills', 'proficiencies', 'tools'] }
  ];

  const sectionScores = {};
  let sectionPoints = 0;
  
  sections.forEach(sec => {
    const isPresent = sec.keywords.some(keyword => cleanResume.includes(keyword));
    sectionScores[sec.name] = isPresent;
    if (isPresent) sectionPoints += 5; // Add up to 20 points for sections
  });

  // 4. Formatting & Style Analysis
  const suggestions = [];

  // Resume Length checks
  const wordCount = resumeText.split(/\s+/).filter(Boolean).length;
  if (wordCount < 100 && wordCount > 0) {
    suggestions.push({
      category: 'Formatting',
      message: 'Your resume seems very short. Expand on your roles and details to provide a comprehensive view of your experience.'
    });
  } else if (wordCount > 1500) {
    suggestions.push({
      category: 'Formatting',
      message: 'Your resume is quite long (over 1500 words). Try to condense it to 1-2 pages by focusing on your most relevant achievements.'
    });
  }

  // Check for action verbs and metrics
  const metricRegex = /\b\d+(?:%|\s*percent|\s*k|\s*m|\s*million|\s*billion|\s*dollars?|\$)\b/gi;
  const metricsFound = (resumeText.match(metricRegex) || []).length;
  if (metricsFound < 3) {
    suggestions.push({
      category: 'Content Impact',
      message: 'Add more quantifiable results (e.g., "$15k saved", "increased sales by 20%", "led team of 5"). Recruiters look for metrics-driven accomplishments.'
    });
  }

  // Add missing section recommendations
  sections.forEach(sec => {
    if (!sectionScores[sec.name]) {
      suggestions.push({
        category: 'Resume Structure',
        message: `Add a clear header or section for "${sec.name}". Having standard sections makes your resume easily parseable by standard ATS.`
      });
    }
  });

  // Suggest adding missing skills
  if (missingSkills.length > 0) {
    const topMissing = missingSkills.slice(0, 5).join(', ');
    suggestions.push({
      category: 'Keyword Matching',
      message: `Incorporate key terms found in the job description like: ${topMissing}. Tailoring your skills to match the job post is highly critical.`
    });
  }

  // Adjust score with section completeness (max score = 100)
  // Let's make score look realistic: base score is percentage match weighted 80%, section complete weighted 20%
  let finalScore = 0;
  if (totalKeywords > 0) {
    finalScore = Math.round((matchPercentage * 0.8) + sectionPoints);
  } else {
    // If no keywords found in JD, score is based on resume quality checks
    finalScore = Math.round(50 + sectionPoints * 2.5); // ranges 50 - 100
  }
  
  // Clamp score between 0 and 100
  finalScore = Math.max(0, Math.min(100, finalScore));

  return {
    score: finalScore,
    matchPercentage: matchPercentage,
    matchedSkills: matchedSkills,
    missingSkills: missingSkills,
    extractedKeywordsCount: totalKeywords,
    sections: sectionScores,
    suggestions: suggestions
  };
}

module.exports = {
  analyzeResume,
  SKILLS_DICTIONARY
};
