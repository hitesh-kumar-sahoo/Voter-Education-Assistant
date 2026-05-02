const API_KEY = "AIzaSyA-PhqEDpRGpgbQRWUNC9jc2YbwsCiHhQQ";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

let chatHistory = [
    {
        role: "user",
        parts: [{ text: "You are an Election Guide Assistant. Answer questions about the voting process clearly and concisely. Format your response cleanly." }]
    },
    {
        role: "model",
        parts: [{ text: "Understood. I am your Election Guide Assistant, ready to help with your voting questions." }]
    }
];

export function initBot() {
    // Initialization is now automatic
    console.log("Bot initialized via REST API.");
}

export async function getBotReply(text) {
    if (!API_KEY || API_KEY.includes("YOUR_")) {
        console.warn("API Key missing, using fallback.");
        return getFallbackReply(text);
    }

    try {
        const newHistory = [...chatHistory, { role: "user", parts: [{ text }] }];

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ contents: newHistory })
        });

        if (!response.ok) {
            console.error("Gemini API Error Status:", response.status);
            const errText = await response.text();
            console.error("Gemini API Error Body:", errText);
            return getFallbackReply(text);
        }

        const data = await response.json();

        if (data.candidates && data.candidates.length > 0 && data.candidates[0].content) {
            const replyText = data.candidates[0].content.parts[0].text;

            // Update history
            chatHistory = newHistory;
            chatHistory.push({ role: "model", parts: [{ text: replyText }] });

            return replyText;
        } else {
            console.error("Unexpected API response structure:", data);
            return getFallbackReply(text);
        }
    } catch (error) {
        console.error("Network or parsing error:", error);
        return getFallbackReply(text);
    }
}

export function getFallbackReply(text) {
    const msg = (text || '').toLowerCase();
    if (msg.includes('register')) return 'To register, visit your state\'s official election website. You\'ll need a valid ID and your current address. Deadlines are usually 15-30 days before Election Day.';
    if (msg.includes('identification') || msg.includes('id')) return 'Most states require a government-issued photo ID such as a driver\'s license or passport. Some accept non-photo IDs. Check your local election office for the exact requirements.';
    if (msg.includes('election day') || msg.includes('when')) return 'Election Day in the USA is the first Tuesday after the first Monday in November. For other countries, check your national election commission\'s official calendar.';
    if (msg.includes('counted') || msg.includes('counting')) return 'Votes are counted by both electronic scanners and manual review. The process is observed by representatives from all parties to ensure transparency and accuracy.';
    if (msg.includes('mail') || msg.includes('absentee')) return 'You can request a mail-in ballot through your state\'s election portal. Request it well before the deadline and return it early to ensure it\'s counted.';
    return 'Great question! I recommend visiting your local election authority\'s official website for the most accurate and up-to-date information specific to your region.';
}
