import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type AccidentZone = Database['public']['Tables']['accident_zones']['Row'];

export const accidentZoneService = {
  async getActiveZones(): Promise<AccidentZone[]> {
    const { data, error } = await supabase
      .from('accident_zones')
      .select('*')
      .eq('active', true)
      .order('severity_rating', { ascending: false });

    if (error) {
      console.error('Error fetching accident zones:', error);
      return [];
    }

    return data || [];
  },

  async getNearbyZones(latitude: number, longitude: number, radiusKm = 10): Promise<AccidentZone[]> {
    const zones = await this.getActiveZones();

    return zones.filter(zone => {
      const distance = this.calculateDistance(
        latitude,
        longitude,
        zone.latitude,
        zone.longitude
      );
      return distance <= radiusKm;
    });
  },

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371;
    const dLat = this.deg2rad(lat2 - lat1);
    const dLon = this.deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.deg2rad(lat1)) *
        Math.cos(this.deg2rad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  },

  deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
  }
};
