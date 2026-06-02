import { supabase, MOCK_COURSES } from "@/lib/supabaseClient";
import DashboardContainer from "@/components/DashboardContainer";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  const { data: courses, error } = supabase
    ? await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: false })
    : { data: null, error: new Error("Supabase client not configured") };

  const isDbConnected = !error && courses !== null;
  const initialCourses = courses || MOCK_COURSES;

  return (
    <DashboardContainer
      initialCourses={initialCourses}
      isDbConnected={isDbConnected}
    />
  );
}
