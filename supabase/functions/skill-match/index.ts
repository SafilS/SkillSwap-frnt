import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { target_user_id, current_user_id } = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const lovableKey = Deno.env.get("LOVABLE_API_KEY")!;

    const supabase = createClient(supabaseUrl, serviceKey);

    // Fetch both users' skills
    const [{ data: currentSkills }, { data: targetSkills }] = await Promise.all([
      supabase.from("skills").select("*").eq("user_id", current_user_id),
      supabase.from("skills").select("*").eq("user_id", target_user_id),
    ]);

    const currentOffering = (currentSkills || []).filter((s: { type: string }) => s.type === "offering").map((s: { name: string }) => s.name);
    const currentLearning = (currentSkills || []).filter((s: { type: string }) => s.type === "learning").map((s: { name: string }) => s.name);
    const targetOffering = (targetSkills || []).filter((s: { type: string }) => s.type === "offering").map((s: { name: string }) => s.name);
    const targetLearning = (targetSkills || []).filter((s: { type: string }) => s.type === "learning").map((s: { name: string }) => s.name);

    // Build prompt for AI
    const prompt = `You are a skill exchange compatibility analyzer.

User A offers: ${currentOffering.join(", ") || "none"}
User A wants to learn: ${currentLearning.join(", ") || "none"}

User B offers: ${targetOffering.join(", ") || "none"}
User B wants to learn: ${targetLearning.join(", ") || "none"}

Analyze their mutual compatibility for a skill exchange. Consider:
1. Does A offer skills that B wants to learn?
2. Does B offer skills that A wants to learn?
3. Are there related/complementary skills?

Return a JSON object with:
- score: number 0-100 (mutual compatibility percentage)
- reasons: array of 2-3 short reason strings (e.g. "B teaches Python that A wants")
- analysis: one sentence summary

Respond ONLY with valid JSON.`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: "You are a skill matching AI. Always respond with valid JSON only." },
          { role: "user", content: prompt },
        ],
        temperature: 0.3,
      }),
    });

    if (!aiResponse.ok) {
      if (aiResponse.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded, try again later." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiResponse.status === 402) {
        return new Response(JSON.stringify({ error: "AI usage limit reached." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      throw new Error(`AI gateway error: ${aiResponse.status}`);
    }

    const aiData = await aiResponse.json();
    const rawContent = aiData.choices?.[0]?.message?.content || "{}";

    let parsed: { score?: number; reasons?: string[]; analysis?: string } = {};
    try {
      // Strip markdown code blocks if present
      const cleaned = rawContent.replace(/```json?\n?/g, "").replace(/```/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      parsed = { score: 0, reasons: [], analysis: "Unable to analyze." };
    }

    const score = Math.min(100, Math.max(0, parsed.score ?? 0));
    const reasons = parsed.reasons ?? [];
    const analysis = parsed.analysis ?? "";

    // Upsert match score
    const userAId = [current_user_id, target_user_id].sort()[0];
    const userBId = [current_user_id, target_user_id].sort()[1];

    await supabase.from("skill_matches").upsert({
      user_a_id: userAId,
      user_b_id: userBId,
      match_score: score,
      match_reasons: reasons,
      ai_analysis: analysis,
      updated_at: new Date().toISOString(),
    }, { onConflict: "user_a_id,user_b_id" });

    return new Response(JSON.stringify({ score, reasons, analysis }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("skill-match error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
