import { useQuery } from '@tanstack/react-query';
import { HealthResponseSchema } from '@app/shared';
import { apiGet } from '../api/client';

// TanStack Query handles loading/error state, caching and refetching for us.
// The queryKey identifies this data in the cache.
export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => apiGet('/health', HealthResponseSchema),
  });
}
