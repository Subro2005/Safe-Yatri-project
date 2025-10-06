import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type Journey = Database['public']['Tables']['journeys']['Row'];
type JourneyInsert = Database['public']['Tables']['journeys']['Insert'];
type JourneyUpdate = Database['public']['Tables']['journeys']['Update'];

export const journeyService = {
  async createJourney(data: Omit<JourneyInsert, 'user_id'>): Promise<Journey | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: journey, error } = await supabase
      .from('journeys')
      .insert({
        ...data,
        user_id: user.id
      })
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error creating journey:', error);
      return null;
    }

    return journey;
  },

  async getActiveJourney(): Promise<Journey | null> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('journeys')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .maybeSingle();

    if (error) {
      console.error('Error fetching active journey:', error);
      return null;
    }

    return data;
  },

  async updateJourney(journeyId: string, updates: JourneyUpdate): Promise<Journey | null> {
    const { data, error } = await supabase
      .from('journeys')
      .update(updates)
      .eq('id', journeyId)
      .select()
      .maybeSingle();

    if (error) {
      console.error('Error updating journey:', error);
      return null;
    }

    return data;
  },

  async completeJourney(journeyId: string, stats: {
    total_distance: number;
    avg_speed: number;
    max_speed: number;
    alerts_count: number;
  }): Promise<Journey | null> {
    return this.updateJourney(journeyId, {
      status: 'completed',
      end_time: new Date().toISOString(),
      ...stats
    });
  },

  async getUserJourneys(limit = 10): Promise<Journey[]> {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('journeys')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching journeys:', error);
      return [];
    }

    return data || [];
  }
};
