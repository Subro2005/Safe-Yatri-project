import { useState, useEffect } from 'react';
import { alertService } from '../services/alertService';
import type { Database } from '../lib/database.types';

type Alert = Database['public']['Tables']['alerts']['Row'];
type AlertInsert = Database['public']['Tables']['alerts']['Insert'];

export function useAlerts(journeyId?: string) {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (journeyId) {
      loadJourneyAlerts(journeyId);
    }
  }, [journeyId]);

  const loadJourneyAlerts = async (jId: string) => {
    setLoading(true);
    const data = await alertService.getJourneyAlerts(jId);
    setAlerts(data);
    setLoading(false);
  };

  const createAlert = async (alertData: Omit<AlertInsert, 'user_id'>) => {
    const newAlert = await alertService.createAlert(alertData);
    if (newAlert) {
      setAlerts(prev => [newAlert, ...prev]);
    }
    return newAlert;
  };

  const clearAlerts = () => {
    setAlerts([]);
  };

  return {
    alerts,
    loading,
    createAlert,
    clearAlerts,
    refreshAlerts: journeyId ? () => loadJourneyAlerts(journeyId) : undefined
  };
}
