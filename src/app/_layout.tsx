import { Stack } from "expo-router";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from '@/src/services/query-client'

export default function RootLayout() {
  return <QueryClientProvider client={queryClient}>
    <Stack />
  </QueryClientProvider>;
}
