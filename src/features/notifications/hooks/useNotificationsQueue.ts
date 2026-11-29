import { useState, useEffect, useCallback } from 'react';
import { healthService, type HealthReadyResponse } from '@/shared/services/health.service';
import { getApiErrorMessage } from '@/shared/types/api.types';
import {
  notificationsService,
  type NotificationDispatchResult,
  type RetryFailedNotificationsResponse,
} from '../services/notifications.service';

export function useNotificationsQueue() {
  const [health, setHealth] = useState<HealthReadyResponse | null>(null);
  const [isLoadingHealth, setIsLoadingHealth] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<NotificationDispatchResult | null>(null);
  const [retryResult, setRetryResult] = useState<RetryFailedNotificationsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = useCallback(async () => {
    try {
      setIsLoadingHealth(true);
      const data = await healthService.getReady();
      setHealth(data);
    } catch {
      setHealth(null);
    } finally {
      setIsLoadingHealth(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    void Promise.resolve().then(() => {
      if (!cancelled) void loadHealth();
    });
    return () => {
      cancelled = true;
    };
  }, [loadHealth]);

  const handleProcessPending = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      setRetryResult(null);
      const res = await notificationsService.processPending();
      setDispatchResult(res);
      await loadHealth();
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(err, 'No se pudo procesar la cola de notificaciones pendientes.'),
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRetryFailed = async () => {
    try {
      setIsRetrying(true);
      setError(null);
      setDispatchResult(null);
      const res = await notificationsService.retryFailed();
      setRetryResult(res);
      await loadHealth();
    } catch (err: unknown) {
      setError(
        getApiErrorMessage(err, 'No se pudo reintentar las notificaciones fallidas.'),
      );
    } finally {
      setIsRetrying(false);
    }
  };

  const activeResult = retryResult?.dispatchResult ?? dispatchResult;

  return {
    health,
    isLoadingHealth,
    isProcessing,
    isRetrying,
    retryResult,
    activeResult,
    error,
    handleProcessPending,
    handleRetryFailed,
  };
}
