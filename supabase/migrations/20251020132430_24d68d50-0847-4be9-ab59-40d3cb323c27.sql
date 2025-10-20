-- Update Teagle brochure titles and descriptions
UPDATE brochures 
SET 
  title = 'Teagle C120 Bale Shredder Brochure',
  description = 'Complete technical specifications and features of the Teagle C120 Bale Shredder'
WHERE brand_name = 'Teagle' 
  AND file_path = '/pdfs/teagle/2024-C120-brochure-UK.pdf';

UPDATE brochures 
SET 
  title = 'Teagle Tomahawk 6200H Mixer Wagon',
  description = 'Detailed brochure for the Teagle Tomahawk 6200H diet mixer wagon with specifications'
WHERE brand_name = 'Teagle' 
  AND file_path = '/pdfs/teagle/2024-Tomahawk-6200H-main.pdf';