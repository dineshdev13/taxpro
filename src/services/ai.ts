import type { ChatMessage } from "../types";

const MOCK_RESPONSES: Record<string, string> = {
    default:
        "I'm here to help you save taxes. You can ask me about 80C, 80D, HRA, or Capital Gains.",
    "save tax":
        "To save more tax, consider maximizing your Section 80C limit (₹1.5L) with PPF or ELSS. You can also look into NPS (₹50k extra) and Health Insurance (Section 80D).",
    "80c":
        "Section 80C allows a deduction of up to ₹1.5 Lakh. Popular options include EPF, PPF, ELSS Mutual Funds, LIC premiums, and 5-year Tax Saving FDs.",
    capital:
        "Long-Term Capital Gains (LTCG) on equity above ₹1 Lakh are taxed at 10% (now 12.5% in new budget proposal). Short-Term Capital Gains (STCG) are taxed at 15% (now 20%). You can harvest gains up to ₹1L to pay zero tax.",
    documents:
        "For filing your ITR, keep these handy: PAN, Aadhaar, Form 16 (from employer), Form 26AS, AIS/TIS (from tax portal), and investment proofs/bank statements.",
};

export async function sendMessage(messages: ChatMessage[]): Promise<string> {
    const apiKey = import.meta.env.VITE_AI_API_KEY;
    const lastUserMessage = messages[messages.length - 1].content.toLowerCase();

    // Artificial delay for realism
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (!apiKey) {
        // Mock Logic
        for (const key in MOCK_RESPONSES) {
            if (lastUserMessage.includes(key)) {
                return MOCK_RESPONSES[key];
            }
        }
        return MOCK_RESPONSES["default"];
    }

    try {
        // Example: Call generic AI endpoint (e.g., OpenAI or Custom)
        // This is just a placeholder implementation
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: messages.map((m) => ({
                    role: m.role,
                    content: m.content,
                })),
            }),
        });

        if (!response.ok) {
            throw new Error("API Request failed");
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error("AI Service Error:", error);
        return "I'm having trouble connecting to the server. Please try again later (or check API Key).";
    }
}
