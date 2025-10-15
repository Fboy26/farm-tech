import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Brochure {
  id: string;
  brand_name: string;
  title: string;
  file_path: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export const useBrochures = (brandName?: string) => {
  return useQuery({
    queryKey: ['brochures', brandName],
    queryFn: async () => {
      let query = supabase
        .from('brochures')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (brandName) {
        query = query.eq('brand_name', brandName);
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      return data as Brochure[];
    }
  });
};
