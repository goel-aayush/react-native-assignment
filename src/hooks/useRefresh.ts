// src/hooks/useRefresh.ts
import { useState, useCallback } from 'react';

export const useRefresh = (refreshAction: () => Promise<void>) => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshAction();
    setRefreshing(false);
  }, [refreshAction]);

  return { refreshing, onRefresh };
};