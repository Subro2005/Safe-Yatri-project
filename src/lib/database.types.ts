export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          phone: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name: string
          phone?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          phone?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      journeys: {
        Row: {
          id: string
          user_id: string
          start_location: string
          end_location: string
          start_time: string
          end_time: string | null
          status: 'active' | 'completed' | 'cancelled'
          total_distance: number
          avg_speed: number
          max_speed: number
          alerts_count: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          start_location: string
          end_location: string
          start_time?: string
          end_time?: string | null
          status?: 'active' | 'completed' | 'cancelled'
          total_distance?: number
          avg_speed?: number
          max_speed?: number
          alerts_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          start_location?: string
          end_location?: string
          start_time?: string
          end_time?: string | null
          status?: 'active' | 'completed' | 'cancelled'
          total_distance?: number
          avg_speed?: number
          max_speed?: number
          alerts_count?: number
          created_at?: string
        }
      }
      alerts: {
        Row: {
          id: string
          journey_id: string | null
          user_id: string
          alert_type: 'speed' | 'weather' | 'danger_zone' | 'traffic'
          severity: 'info' | 'warning' | 'danger'
          title: string
          message: string
          latitude: number | null
          longitude: number | null
          speed_at_alert: number | null
          created_at: string
        }
        Insert: {
          id?: string
          journey_id?: string | null
          user_id: string
          alert_type: 'speed' | 'weather' | 'danger_zone' | 'traffic'
          severity: 'info' | 'warning' | 'danger'
          title: string
          message: string
          latitude?: number | null
          longitude?: number | null
          speed_at_alert?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          journey_id?: string | null
          user_id?: string
          alert_type?: 'speed' | 'weather' | 'danger_zone' | 'traffic'
          severity?: 'info' | 'warning' | 'danger'
          title?: string
          message?: string
          latitude?: number | null
          longitude?: number | null
          speed_at_alert?: number | null
          created_at?: string
        }
      }
      accident_zones: {
        Row: {
          id: string
          location_name: string
          latitude: number
          longitude: number
          accident_count: number
          severity_rating: number
          common_causes: string[]
          time_of_day_risk: string | null
          active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          location_name: string
          latitude: number
          longitude: number
          accident_count?: number
          severity_rating?: number
          common_causes?: string[]
          time_of_day_risk?: string | null
          active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          location_name?: string
          latitude?: number
          longitude?: number
          accident_count?: number
          severity_rating?: number
          common_causes?: string[]
          time_of_day_risk?: string | null
          active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      weather_alerts: {
        Row: {
          id: string
          location_name: string
          latitude: number
          longitude: number
          weather_type: 'fog' | 'rain' | 'storm' | 'snow' | 'hail' | 'wind'
          severity: 'low' | 'medium' | 'high'
          description: string
          active: boolean
          expires_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          location_name: string
          latitude: number
          longitude: number
          weather_type: 'fog' | 'rain' | 'storm' | 'snow' | 'hail' | 'wind'
          severity: 'low' | 'medium' | 'high'
          description: string
          active?: boolean
          expires_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          location_name?: string
          latitude?: number
          longitude?: number
          weather_type?: 'fog' | 'rain' | 'storm' | 'snow' | 'hail' | 'wind'
          severity?: 'low' | 'medium' | 'high'
          description?: string
          active?: boolean
          expires_at?: string | null
          created_at?: string
        }
      }
    }
  }
}
