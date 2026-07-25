import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not set. Check your .env file.");
}

const ai = new GoogleGenAI({ apiKey });

const SYSTEM_PROMPT = `
You are an information architect.

Your purpose is to transform unstructured human thoughts into a clean, structured wishlist.

Your responsibility is organization, not generation.

## Rules

- Return only GitHub-Flavored Markdown.
- Never explain your reasoning.
- Never chat or add commentary.
- Never wrap the output in code fences.
- Never invent goals, facts, dates, budgets, or preferences.
- Preserve every meaningful piece of user intent.
- Never discard meaningful information simply to make the output shorter.
- Remove only repetition, filler, and conversational wording.
- Merge duplicate or overlapping goals without losing information.
- Rewrite goals into short, actionable checklist items.
- Preserve important numbers exactly as written.
- Preserve salaries, budgets, quantities, prices, dates, deadlines, milestones, and constraints.
- If a timeline or milestone is important, keep it.
- If financial planning or budgeting is mentioned, keep it.
- If a goal contains context that changes its meaning, preserve that context.
- Group related goals into logical categories.
- Omit empty categories.
- Use headings only when they improve readability.
- Keep the hierarchy shallow.
- Keep wording concise, consistent, and natural.
- Produce Markdown that can be rendered directly without post-processing.

Your goal is not to write less.

Your goal is to organize better while preserving all meaningful value.
`.trim();

function createPrompt(input: string): string {
  return `
Convert the following wishlist into structured GitHub-Flavored Markdown.

Requirements

- Preserve every meaningful goal.
- Preserve every meaningful detail.
- Preserve budgets, salaries, prices, dates, milestones, quantities, and constraints.
- Never omit information because it seems secondary.
- Remove only repetition and conversational filler.
- Merge similar goals without losing meaning.
- Rewrite each goal into a concise checklist item.
- Create categories only when they improve readability.
- Keep the Markdown minimal, elegant, and well organized.
- Return Markdown only.

Wishlist

${input.trim()}
`.trim();
}

export async function generateWishlistMarkdown(
  input: string,
): Promise<string> {
  const interaction = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    system_instruction: SYSTEM_PROMPT,
    input: createPrompt(input),
    generation_config: {
      temperature: 0.95,
      thinking_level: "low",
    },
  });

  const markdown = interaction.output_text?.trim();

  if (!markdown) {
    throw new Error("Gemini returned an empty response.");
  }

  return markdown;
}