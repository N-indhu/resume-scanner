const dictionary = require("../data/skillsDictionary");

const STOP_WORDS = new Set([
  "the", "and", "for", "are", "with", "you", "your", "will", "have", "has",
  "that", "this", "from", "our", "who", "job", "role", "team", "work",
  "years", "year", "experience", "ability", "strong", "including", "such",
  "etc", "into", "using", "able", "well", "new", "not", "all", "any", "can",
  "must", "should", "would", "they", "their", "them", "a", "an", "of", "to",
  "in", "on", "as", "is", "be", "or", "we", "at", "by",
]);

const ALL_DICTIONARY_TERMS = Object.values(dictionary).flat();

function normalize(text) {
  return text.replace(/\r/g, " ").replace(/\s+/g, " ").toLowerCase().trim();
}

// Pulls out meaningful keywords/phrases from a block of text (job description or resume).
// Combines: dictionary term matches + frequent significant single words.
function extractKeywords(rawText) {
  const text = normalize(rawText);
  const found = new Set();

  ALL_DICTIONARY_TERMS.forEach((term) => {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(term)}(?![a-z0-9])`, "i");
    if (pattern.test(text)) found.add(term);
  });

  // also capture standalone capitalized-looking tech words the dictionary might miss,
  // by scanning simple word tokens of length >= 3 that aren't stop words and appear 2+ times
  const words = text.match(/[a-z][a-z0-9+.#/-]{2,}/g) || [];
  const freq = {};
  words.forEach((w) => {
    if (STOP_WORDS.has(w)) return;
    freq[w] = (freq[w] || 0) + 1;
  });
  Object.entries(freq)
    .filter(([w, count]) => count >= 2 && w.length > 3)
    .slice(0, 25)
    .forEach(([w]) => found.add(w));

  return Array.from(found);
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Checks how many keywords from `required` appear in `text`
function matchKeywords(text, required) {
  const norm = normalize(text);
  const matched = [];
  const missing = [];
  required.forEach((kw) => {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegex(kw)}(?![a-z0-9])`, "i");
    if (pattern.test(norm)) matched.push(kw);
    else missing.push(kw);
  });
  return { matched, missing };
}

function scoreEducation(text) {
  const norm = normalize(text);
  const hasDegree = dictionary.degrees.some((d) => norm.includes(d));
  return hasDegree ? 100 : 40;
}

function scoreExperience(text) {
  const norm = normalize(text);
  let score = 40;
  if (/\d+\s*\+?\s*(years|yrs)/i.test(norm)) score += 20;
  const quantified = (norm.match(/\d+%|\$\d+|\d+x\b/g) || []).length;
  score += Math.min(quantified * 5, 25);
  const actionVerbs = ["led", "built", "developed", "designed", "managed", "created",
    "improved", "launched", "implemented", "optimized", "reduced", "increased"];
  const verbHits = actionVerbs.filter((v) => norm.includes(v)).length;
  score += Math.min(verbHits * 3, 15);
  return Math.min(score, 100);
}

function scoreFormatting(rawText) {
  const norm = normalize(rawText);
  const warnings = [];
  let score = 100;

  const wordCount = norm.split(" ").filter(Boolean).length;
  if (wordCount < 150) {
    warnings.push("Resume looks quite short — add more detail on your experience and impact.");
    score -= 20;
  }
  if (wordCount > 1200) {
    warnings.push("Resume is very long — most ATS reviewers and recruiters prefer 1-2 pages.");
    score -= 10;
  }
  if (!/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(rawText)) {
    warnings.push("No email address detected — make sure your contact info is in plain text, not an image.");
    score -= 20;
  }
  if (!/(\+?\d[\d\s().-]{7,}\d)/.test(rawText)) {
    warnings.push("No phone number detected.");
    score -= 10;
  }
  const hasSectionHeaders = ["experience", "education", "skills"].every((s) => norm.includes(s));
  if (!hasSectionHeaders) {
    warnings.push("Couldn't find clear section headers (Experience / Education / Skills) — use standard headings so ATS software can parse your resume.");
    score -= 15;
  }
  if (!/[•\-*]/.test(rawText)) {
    warnings.push("No bullet points detected — bullet points make achievements easier for both ATS and recruiters to scan.");
    score -= 10;
  }

  return { score: Math.max(score, 0), warnings };
}

/**
 * Main entry point. Compares resume text against an optional job description.
 * Returns an overall score, section scores, matched/missing keywords, and ATS warnings.
 */
function analyzeResume(resumeText, jobDescription) {
  const jdProvided = Boolean(jobDescription && jobDescription.trim().length > 20);
  const requiredKeywords = jdProvided
    ? extractKeywords(jobDescription)
    : extractKeywords(resumeText).slice(0, 20); // fallback: just show detected skills

  const { matched, missing } = matchKeywords(resumeText, requiredKeywords);
  const skillsScore = requiredKeywords.length
    ? Math.round((matched.length / requiredKeywords.length) * 100)
    : 100;

  const experienceScore = scoreExperience(resumeText);
  const educationScore = scoreEducation(resumeText);
  const { score: formattingScore, warnings } = scoreFormatting(resumeText);

  const weights = jdProvided
    ? { skills: 0.45, experience: 0.25, education: 0.1, formatting: 0.2 }
    : { skills: 0.2, experience: 0.35, education: 0.15, formatting: 0.3 };

  const overallScore = Math.round(
    skillsScore * weights.skills +
      experienceScore * weights.experience +
      educationScore * weights.education +
      formattingScore * weights.formatting
  );

  return {
    overallScore,
    jdProvided,
    sectionScores: {
      skills: skillsScore,
      experience: experienceScore,
      education: educationScore,
      formatting: formattingScore,
    },
    matchedKeywords: matched,
    missingKeywords: missing,
    atsWarnings: warnings,
  };
}

module.exports = { analyzeResume, extractKeywords };
