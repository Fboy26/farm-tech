-- Update the first brochure to the new 6200H PDF
UPDATE brochures 
SET 
  file_path = '/pdfs/teagle/2024-Tomahawk-6200H-main.pdf',
  title = 'TOMAHAWK 6200H Mounted Bale Processor',
  description = '2.5m3 capacity mounted bale processor for feeding and bedding applications'
WHERE brand_name = 'teagle' 
AND file_path = '/pdfs/teagle/2024-C120-brochure-UK.pdf';