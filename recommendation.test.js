const assert = require("node:assert/strict");

global.CAREERS = [
  {
    id: "software-engineer",
    interests: ["technology", "building"],
    environment: ["remote"],
    tags: ["Systems"],
    weights: { analytical: 4, creative: 2, communication: 2, technical: 5, leadership: 1 }
  },
  {
    id: "content-strategist",
    interests: ["writing", "design"],
    environment: ["remote"],
    tags: ["Research"],
    weights: { analytical: 2, creative: 5, communication: 5, technical: 1, leadership: 2 }
  }
];

const { getRecommendations } = require("../src/recommendation");

const technicalProfile = {
  education: "student",
  environment: "remote",
  interests: ["technology", "building"],
  skills: { analytical: 5, creative: 2, communication: 2, technical: 5, leadership: 2 }
};

const creativeProfile = {
  education: "switcher",
  environment: "remote",
  interests: ["writing", "design"],
  skills: { analytical: 3, creative: 5, communication: 5, technical: 1, leadership: 3 }
};

assert.equal(getRecommendations(technicalProfile)[0].id, "software-engineer");
assert.equal(getRecommendations(creativeProfile)[0].id, "content-strategist");
assert.ok(getRecommendations(technicalProfile)[0].score > getRecommendations(technicalProfile)[1].score);

console.log("Recommendation scoring tests passed.");
