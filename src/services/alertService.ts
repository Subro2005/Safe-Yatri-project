import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type Alert = Database['public']['Tables']['alerts']['Row'];
type AlertInsert = Database['public']['Tables']['alerts']['Insert'];

export const alertService = {
  async createAlert(data: Omit<AlertInsert, 'user_id'>): Promise<Alert | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: alert, error } = await supabase
      .from('alerts')
      .insert({
        ...data,
        user_id: user.id
      })
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating alert:', error);
      return null;
    }

    return alert;
  },

  async getJourneyAlerts(journeyId: string): Promise<Alert[]> {
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('journey_id', journeyId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching alerts:', error);
      return [];
    }

    return data || [];
  },

  async getUserAlerts(limit = 50): Promise<Alert[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching user alerts:', error);
      return [];
    }

    return data || [];
  }
};
