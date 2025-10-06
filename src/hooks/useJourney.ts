import { useState, useEffect } from 'react';
import { journeyService } from '../services/journeyService';
import type { Database } from '../lib/database.types';

type Journey = Database['public']['Tables']['journeys']['Row'];

export function useJourney() {
  const [activeJourney, setActiveJourney] = useState<Journey | null>(null);
  const [journeyHistory, setJourneyHistory] = useState<Journey[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadActiveJourney();
    loadJourneyHistory();
  }, []);

  const loadActiveJourney = async () => {
    setLoading(true);
    const journey = await journeyService.getActiveJourney();
    setActiveJourney(journey);
    setLoading(false);
  };

  const loadJourneyHistory = async () => {
    const journeys = await journeyService.getUserJourneys();
    setJourneyHistory(journeys);
  };

  const startJourney = async (startLocation: string, endLocation: string) => {
    const journey = await journeyService.createJourney({
      start_location: startLocation,
      end_location: endLocation,
      status: 'active'
    });

    if (journey) {
      setActiveJourney(journey);
    }

    return journey;
  };

  const updateJourneyStats = async (
    journeyId: string,
    stats: {
      total_distance?: number;
      avg_speed?: number;
      max_speed?: number;
      alerts_count?: number;
    }
  ) => {
    const updated = await journeyService.updateJourney(journeyId, stats);
    if (updated) {
      setActiveJourney(updated);
    }
    return updated;
  };

  const completeJourney = async (
    journeyId: string,
    stats: {
      total_distance: number;
      avg_speed: number;
      max_speed: number;
      alerts_count: number;
    }
  ) => {
    const completed = await journeyService.completeJourney(journeyId, stats);
    if (completed) {
      setActiveJourney(null);
      await loadJourneyHistory();
    }
    return completed;
  };

  return {
    activeJourney,
    journeyHistory,
    loading,
    startJourney,
    updateJourneyStats,
    completeJourney,
    refreshActiveJourney: loadActiveJourney,
    refreshHistory: loadJourneyHistory
  };
}
