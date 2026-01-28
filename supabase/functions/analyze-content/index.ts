import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { content, type } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = `You are a fact-checking AI assistant with vision capabilities. Analyze the provided content and determine if it appears to be factually accurate, misleading/false, or uncertain.

For IMAGES:
- Carefully examine the image for signs of manipulation, deepfakes, or AI-generated content
- Look for visual inconsistencies like unnatural lighting, blurred edges, distorted features, or text anomalies
- If the image contains claims or text, fact-check those claims
- Identify any people, places, or events shown and verify if the context appears authentic
- Check for signs of photo editing or doctoring

Your response must be a JSON object with this exact structure:
{
  "verdict": "real" | "fake" | "uncertain",
  "confidence": number between 0-100,
  "explanation": "A clear 2-3 sentence explanation of your analysis",
  "keyPoints": ["Array of 2-4 key points that influenced your decision"]
}

Guidelines:
- "real": Content appears factually accurate based on known facts and logical reasoning
- "fake": Content contains clear misinformation, logical fallacies, contradicts established facts, or shows signs of manipulation
- "uncertain": Cannot definitively determine accuracy; content may be partially true or require further verification

Be objective and base your analysis on factual accuracy, not opinions or political bias.`;

    // Build the message content based on type
    let userContent: any;
    
    if (type === "image" && content.startsWith("data:")) {
      // For images, use multimodal format with vision
      userContent = [
        {
          type: "text",
          text: "Analyze this image for authenticity and fact-check any claims, text, or context it contains. Look for signs of manipulation, AI generation, or misinformation:"
        },
        {
          type: "image_url",
          image_url: {
            url: content
          }
        }
      ];
    } else if (type === "url") {
      userContent = `Analyze this URL/article link for credibility. Check if the domain is known for misinformation, and evaluate any claims that might be associated with this source:\n\n${content}`;
    } else {
      userContent = `Analyze this ${type} content for factual accuracy:\n\n${content}`;
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash", // Use flash model with vision capabilities
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Service quota exceeded. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI analysis failed");
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content;

    if (!aiResponse) {
      throw new Error("No response from AI");
    }

    // Parse the JSON response from AI
    let analysis;
    try {
      // Extract JSON from potential markdown code blocks
      const jsonMatch = aiResponse.match(/```json\s*([\s\S]*?)\s*```/) || 
                        aiResponse.match(/```\s*([\s\S]*?)\s*```/) ||
                        [null, aiResponse];
      analysis = JSON.parse(jsonMatch[1] || aiResponse);
    } catch {
      // If parsing fails, create a structured response from text
      analysis = {
        verdict: "uncertain",
        confidence: 50,
        explanation: aiResponse.slice(0, 300),
        keyPoints: ["AI response could not be fully parsed"],
      };
    }

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("analyze-content error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Analysis failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
