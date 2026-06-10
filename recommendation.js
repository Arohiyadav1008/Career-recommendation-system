function normalizeScore(value, max) {
  return Math.round((value / max) * 100);
}

function careerFitScore(profile, career) {
  const skillMax = Object.values(career.weights).reduce((total, weight) => total + weight * 5, 0);
  const skillScore = Object.entries(career.weights).reduce((total, [skill, weight]) => {
    return total + (profile.skills[skill] || 0) * weight;
  }, 0);

  const interestMatches = career.interests.filter((interest) => profile.interests.includes(interest)).length;
  const interestScore = career.interests.length ? interestMatches / career.interests.length : 0;
  const environmentScore = career.environment.includes(profile.environment) ? 1 : 0.55;
  const educationBoost = profile.education === "switcher" && career.tags.includes("Research") ? 0.03 : 0;

  const combined = normalizeScore(skillScore, skillMax) * 0.62 + interestScore * 28 + environmentScore * 10 + educationBoost * 100;
  return Math.min(99, Math.max(1, Math.round(combined)));
}

function getRecommendations(profile, careers = CAREERS) {
  return careers
    .map((career) => ({
      ...career,
      score: careerFitScore(profile, career),
      matchedInterests: career.interests.filter((interest) => profile.interests.includes(interest))
    }))
    .sort((a, b) => b.score - a.score);
}

if (typeof module !== "undefined") {
  module.exports = { careerFitScore, getRecommendations };
}
