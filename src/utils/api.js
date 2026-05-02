// OpenRouter API Configuration
export const OPENROUTER_CONFIG = {
  API_KEY: import.meta.env.VITE_OPENROUTER_API_KEY || "YOUR_OPENROUTER_API_KEY_HERE",
  API_URL: "https://openrouter.ai/api/v1/chat/completions",
  MODEL: "moonshotai/kimi-k2",
  MAX_TOKENS: 2000,
  TEMPERATURE: 0.7,
};

/**
 * Stream AI responses from OpenRouter/Kimi API
 * @param {string} system - System message (role/context)
 * @param {string} user - User message (actual request)
 * @param {function} onChunk - Callback for each chunk of response
 * @returns {Promise<string>} - Full response text
 */
export async function streamKimi(system, user, onChunk) {
  try {
    console.log("🔑 Using OpenRouter API Key:", OPENROUTER_CONFIG.API_KEY ? `${OPENROUTER_CONFIG.API_KEY.substring(0, 10)}...` : "NOT SET");
    console.log("🌐 API URL:", OPENROUTER_CONFIG.API_URL);
    console.log("🤖 Model:", OPENROUTER_CONFIG.MODEL);
    
    const res = await fetch(OPENROUTER_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENROUTER_CONFIG.API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "AI Sales Agent"
      },
      body: JSON.stringify({
        model: OPENROUTER_CONFIG.MODEL,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user }
        ],
        stream: true,
        temperature: OPENROUTER_CONFIG.TEMPERATURE,
        max_tokens: OPENROUTER_CONFIG.MAX_TOKENS
      })
    });

    console.log("📡 Response status:", res.status, res.statusText);

    if (!res.ok) {
      const errorText = await res.text();
      console.error("❌ API Error Response:", errorText);
      throw new Error(`API Error: ${res.status} ${res.statusText} - ${errorText}`);
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let full = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n");

      for (const line of lines) {
        if (!line.trim() || line.trim() === "data: [DONE]") continue;
        if (line.startsWith("data: ")) {
          try {
            const data = JSON.parse(line.slice(6));
            const content = data.choices?.[0]?.delta?.content;
            if (content) {
              full += content;
              onChunk(full);
            }
          } catch (e) {
            // Skip invalid JSON
          }
        }
      }
    }

    return full;
  } catch (error) {
    console.error("Kimi API Error:", error);
    onChunk("❌ Error: " + error.message);
    return "";
  }
}

/**
 * Score an image using OpenRouter Vision API
 * @param {string} dataUrl - Base64 encoded image data URL
 * @param {string} platform - Platform name (e.g., "Facebook")
 * @param {string} format - Ad format (e.g., "carousel")
 * @param {string} goal - Campaign goal
 * @returns {Promise<object>} - Parsed JSON response with scores
 */
export async function scoreOneImage(dataUrl, platform, format, goal) {
  try {
    const res = await fetch(OPENROUTER_CONFIG.API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENROUTER_CONFIG.API_KEY}`,
        "HTTP-Referer": window.location.origin,
        "X-Title": "AI Sales Agent"
      },
      body: JSON.stringify({
        model: OPENROUTER_CONFIG.MODEL,
        messages: [{
          role: "user",
          content: [
            { type: "image_url", image_url: { url: dataUrl } },
            {
              type: "text",
              text: `Score this ${platform} ${format} ad creative for ${goal}. Return ONLY valid JSON (no markdown, no extra text) with this exact structure:
{
  "overall": 85,
  "grade": "A",
  "predictedCTR": "2.8%",
  "scores": {
    "scrollStop": 90,
    "clarity": 85,
    "hook": 80,
    "trust": 75,
    "ctaVisibility": 88,
    "mobileReady": 92,
    "emotional": 78,
    "platformNative": 85
  },
  "working": ["Strong visual contrast", "Clear product focus"],
  "fixes": ["Add urgency element", "Improve CTA button"],
  "quickWins": ["Test red CTA button", "Add social proof badge"],
  "abTests": ["Headline A vs B", "Background color variants"],
  "compliance": "✅ No policy violations detected"
}`
            }
          ]
        }],
        stream: false,
        temperature: 0.3,
        max_tokens: 1000
      })
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Vision API Error: ${res.status} - ${errorText}`);
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content || "{}";
    
    // Extract JSON from response (handle markdown code blocks)
    let jsonStr = content.trim();
    if (jsonStr.startsWith("```")) {
      jsonStr = jsonStr.replace(/```json\n?/g, "").replace(/```\n?/g, "");
    }
    
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Vision API Error:", error);
    throw error;
  }
}

// Alias for backward compatibility
export const streamClaude = streamKimi;
