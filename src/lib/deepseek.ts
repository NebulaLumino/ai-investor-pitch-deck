import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generatePitchDeck(params: {
  companyName: string; problem: string; solution: string; marketSize: string;
  businessModel: string; team: string; fundingAsk: string;
}): Promise<string> {
  const prompt = `You are a world-class startup pitch coach. Generate a comprehensive investor pitch deck for:

**Company:** ${params.companyName}
**Problem:** ${params.problem}
**Solution:** ${params.solution}
**Market Size:** ${params.marketSize}
**Business Model:** ${params.businessModel}
**Team:** ${params.team}
**Funding Ask:** ${params.fundingAsk}

Generate a complete pitch deck with 10-12 slides:
1. **Title Slide** — company name, tagline, founder names
2. **Problem** — the pain point with specific data/statistics
3. **Solution** — your product/service and how it solves the problem
4. **Market Opportunity** — TAM/SAM/SOM with sizing
5. **Product** — key features and demo description
6. **Business Model** — how you make money
7. **Traction** — early metrics, LOIs, pilot customers
8. **Competition** — competitive landscape and your moat
9. **Team** — backgrounds and why this team wins
10. **Financials** — revenue projections or key metrics
11. **The Ask** — funding amount, use of funds, timeline
12. **Vision** — where you're going in 5 years

For each slide include: **Slide Title**, **Key Points** (3-5 bullets), and **Speaker Notes** (2-3 sentences).

Format as clean markdown with ## Slide N: Title headers. Be specific and compelling.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat", messages: [{ role: "user", content: prompt }],
    temperature: 0.7, max_tokens: 3000,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
