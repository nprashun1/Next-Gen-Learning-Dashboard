CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    progress INTEGER NOT NULL CHECK (progress >= 0 AND progress <= 100),
    icon_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to courses" 
ON public.courses 
FOR SELECT 
USING (true);

TRUNCATE TABLE public.courses;

INSERT INTO public.courses (title, progress, icon_name) VALUES
('Advanced React & Performance', 85, 'Atom'),
('Systems Design & Microservices', 64, 'Cpu'),
('Terminal Mastery & Automation', 92, 'Terminal'),
('Futuristic UI & Motion Design', 40, 'Palette');

SELECT * FROM public.courses;
