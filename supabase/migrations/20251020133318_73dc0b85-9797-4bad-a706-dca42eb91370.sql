-- Replace Teagle brochures with new PDFs
BEGIN;

-- Remove existing Teagle brochures to avoid duplicates
DELETE FROM public.brochures WHERE brand_name = 'teagle';

-- Insert the new brochures
INSERT INTO public.brochures (brand_name, title, file_path, description)
VALUES
  ('teagle', 'Teagle Tomahawk 6200H – Main Brochure 2024', '/pdfs/teagle/2024-Tomahawk-6200H-main.pdf', 'Official 2024 main brochure for Tomahawk 6200H.'),
  ('teagle', 'Teagle Tomahawk 6200H – Product Brochure 2024', '/pdfs/teagle/2024-Tomahawk-6200H.pdf', 'Detailed product brochure for the 6200H Mounted Bale Processor.'),
  ('teagle', 'Teagle C120 – Brochure 2024 (UK)', '/pdfs/teagle/2024-C120-brochure-UK.pdf', 'C120 Bale Processor brochure for the UK market (2024).');

COMMIT;