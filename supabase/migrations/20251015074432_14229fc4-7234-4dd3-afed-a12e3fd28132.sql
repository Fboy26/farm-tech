-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create brochures table
CREATE TABLE public.brochures (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_name text NOT NULL,
  title text NOT NULL,
  file_path text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.brochures ENABLE ROW LEVEL SECURITY;

-- Allow public read access (no auth required)
CREATE POLICY "Anyone can view brochures"
  ON public.brochures
  FOR SELECT
  USING (true);

-- Create update trigger for updated_at
CREATE TRIGGER update_brochures_updated_at
  BEFORE UPDATE ON public.brochures
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data for each brand
INSERT INTO public.brochures (brand_name, title, file_path, description) VALUES
  ('schaeffer', 'Schaeffer Product Catalog', '/pdfs/schaeffer/brochure.pdf', 'Complete product catalog for Schaeffer loaders'),
  ('strautmann', 'Strautmann Equipment Guide', '/pdfs/strautmann/brochure.pdf', 'Agricultural equipment and machinery catalog'),
  ('teagle', 'Teagle Product Range', '/pdfs/teagle/brochure.pdf', 'Comprehensive Teagle equipment brochure'),
  ('goweil', 'Goweil Machinery Catalog', '/pdfs/goweil/brochure.pdf', 'Goweil baling and wrapping equipment'),
  ('garant-kotte', 'Garant Kotte Solutions', '/pdfs/garant-kotte/brochure.pdf', 'Slurry and liquid manure technology'),
  ('sip', 'SIP Equipment Brochure', '/pdfs/sip/brochure.pdf', 'SIP agricultural machinery catalog'),
  ('chioda', 'Chioda Product Guide', '/pdfs/chioda/brochure.pdf', 'Chioda equipment and implements');