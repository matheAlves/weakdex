
import { QueryClient } from '@tanstack/react-query';

const MINUTE = 1000 * 60;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * MINUTE, // 5 minutes
      gcTime: 10 * MINUTE,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default queryClient