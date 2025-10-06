import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type WeatherAlert = Database['public']['Tables']['weather_alerts']['Row'];

export const weatherService = {
  async getActiveWeatherAlerts(): Promise<WeatherAlert[]> {
    const now = new Date().toISOString();

    const { data, error } = await supabase
      .from('weather_alerts')
      .select('*')
      .eq('active', true)
      .or(`expires_at.is.null,expires_at.gt.${now}`)
      .order('severity', { ascending: false });

    if (error) {
      console.error('Error fetching weather alerts:', error);
      return [];
    }

    return data || [];
  },

  async getNearbyWeatherAlerts(latitude: number, longitude: number, radiusKm = 20): Promise<WeatherAlert[]> {
    const alerts = await this.getActiveWeatherAlerts();

    return alerts.filter(alert => {
      const distance = this.calculateDistance(
        latitude,
        longitude,
        alert.latitude,
        alert.longitude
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
