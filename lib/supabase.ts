import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://qvjuznxwrhdmcsnveqld.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF2anV6bnh3cmhkbWNzbnZlcWxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NDUzNzAsImV4cCI6MjA5MjEyMTM3MH0.wp5UR9qG47H6CwxKPjwxNGu1eazk9litry2OW3vf75E"
);