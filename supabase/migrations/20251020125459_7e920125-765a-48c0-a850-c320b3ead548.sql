-- Remove the C120 brochure entry
DELETE FROM brochures 
WHERE brand_name = 'teagle' 
AND file_path = '/pdfs/teagle/2024-C120-brochure-UK.pdf';

-- Update the first brochure entry to point to the new PDF
UPDATE brochures 
SET 
  file_path = '/pdfs/teagle/2024-C120-brochure-UK.pdf',
  title = 'Teagle Tomahawk Bale Processors',
  description = 'Complete range of Teagle Tomahawk bale processors and equipment'
WHERE brand_name = 'teagle' 
AND file_path = '/pdfs/teagle/brochure.pdf';