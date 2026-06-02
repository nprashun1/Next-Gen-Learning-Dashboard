import { createClient } from "@supabase/supabase-js";

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at?: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export const MOCK_COURSES: Course[] = [
  {
    id: "mock-1",
    title: "Advanced React & Performance",
    progress: 85,
    icon_name: "Atom",
  },
  {
    id: "mock-2",
    title: "Systems Design & Microservices",
    progress: 64,
    icon_name: "Cpu",
  },
  {
    id: "mock-3",
    title: "Terminal Mastery & Automation",
    progress: 92,
    icon_name: "Terminal",
  },
  {
    id: "mock-4",
    title: "Futuristic UI & Motion Design",
    progress: 40,
    icon_name: "Palette",
  },
];
