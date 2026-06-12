/**
 * Scaffold for the GenAI layer.
 * Later: replace mockResponse() with real Gemini calls.
 */

function mockResponse({ careerLabel, profile, userMessage }) {
  const topTraits = profile?.topTraits?.length ? profile.topTraits.join(", ") : "your profile";
  return `Mock Odyssey (AI not connected yet).\n\nCareer: ${careerLabel ?? "(not selected)"}\nTop traits: ${topTraits}\nYour question: "${userMessage}"\n\nNext, Odyssey would: map skills/industries, simulate likely environments, and propose a 30-day exploration plan.`;
}

export async function sendOdysseyMessage({ careerLabel, profile, userMessage }) {
  // Keep async signature so Gemini integration becomes drop-in.
  await new Promise((r) => setTimeout(r, 350));

  return mockResponse({ careerLabel, profile, userMessage });
}

