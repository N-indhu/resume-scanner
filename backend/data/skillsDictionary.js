// A broad dictionary of common resume/job-description keywords, grouped by category.
// Used as a fallback vocabulary when checking generic ATS keyword coverage,
// and to power the "detected skills" breakdown shown in the UI.

module.exports = {
  languages: [
    "javascript", "typescript", "python", "java", "c++", "c#", "go", "golang",
    "ruby", "php", "swift", "kotlin", "rust", "scala", "sql", "html", "css",
  ],
  frameworks: [
    "react", "angular", "vue", "next.js", "nuxt", "express", "django", "flask",
    "spring", "spring boot", "node.js", "asp.net", ".net", "laravel", "fastapi",
    "redux", "tailwind", "bootstrap", "graphql", "rest api",
  ],
  data: [
    "mongodb", "postgresql", "mysql", "sqlite", "redis", "elasticsearch",
    "firebase", "dynamodb", "oracle", "data analysis", "data science",
    "machine learning", "deep learning", "nlp", "pandas", "numpy",
    "tensorflow", "pytorch", "scikit-learn", "power bi", "tableau",
  ],
  cloudDevops: [
    "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "terraform",
    "ci/cd", "jenkins", "github actions", "linux", "nginx", "microservices",
    "serverless", "devops",
  ],
  tools: [
    "git", "github", "gitlab", "jira", "confluence", "figma", "postman",
    "vs code", "webpack", "vite",
  ],
  softSkills: [
    "communication", "leadership", "teamwork", "problem solving",
    "time management", "collaboration", "adaptability", "critical thinking",
    "project management", "agile", "scrum", "mentoring", "ownership",
  ],
  degrees: [
    "bachelor", "master", "phd", "b.tech", "m.tech", "b.sc", "m.sc", "mba",
    "computer science", "information technology", "software engineering",
  ],
};
