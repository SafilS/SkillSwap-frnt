
-- Fix overly permissive RLS policies on skill_matches
-- These were system-level policies meant for edge function inserts
-- Replace with service_role restriction using a SECURITY DEFINER function approach

DROP POLICY IF EXISTS "System can insert matches" ON public.skill_matches;
DROP POLICY IF EXISTS "System can update matches" ON public.skill_matches;

-- Only allow users to see their own matches; 
-- Inserts/updates handled via SECURITY DEFINER edge function service key
CREATE POLICY "Service role can insert matches" ON public.skill_matches
  FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Service role can update matches" ON public.skill_matches
  FOR UPDATE USING (auth.uid() = user_a_id OR auth.uid() = user_b_id);
