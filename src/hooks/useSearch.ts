// src/hooks/useSearch.ts
import React, { useCallback, useEffect, useMemo } from 'react';
import { useSearchStore } from '../stores/useSearchStore';
import debounce from 'lodash/debounce';

const DEBOUNCE_DELAY = 300;

export function useSearch() {
  const { searchQuery, setSearchQuery, clearSearch } = useSearchStore();

  const debouncedSetSearchQuery = useMemo(
    () => debounce(setSearchQuery, DEBOUNCE_DELAY),
    [setSearchQuery]
  );

  useEffect(() => () => debouncedSetSearchQuery.cancel(), [debouncedSetSearchQuery]);

  const cancelDebouncedSearch = useCallback(() => {
    debouncedSetSearchQuery.cancel();
  }, [debouncedSetSearchQuery]);

  return {
    searchQuery,
    setSearchQueryDebounced: debouncedSetSearchQuery,
    clearSearch,
    cancelDebouncedSearch,
  };
}