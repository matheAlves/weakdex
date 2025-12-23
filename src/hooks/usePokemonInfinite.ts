import httpClient from '@/src/services/http-client';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useSearchStore } from '@/src/stores/useSearchStore';

const POKEMON_LIMIT = 20;
const SPRITE_BASE_URL = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export type PokemonListItem = {
  name: string;
  url: string;
};

export type PokemonListPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

const fetchPokemonPage = async (offset: number, searchQuery?: string): Promise<PokemonListPage> => {
  const params: any = {
    limit: POKEMON_LIMIT,
    offset,
  };
  if (searchQuery && searchQuery.trim()) {
    params.name = searchQuery.trim();
  }
  const { data } = await httpClient.get<PokemonListPage>('/pokemon', {
    params,
  });

  return data;
};

const extractPokemonId = (url: string): number | null => {
  const id = url.split('/').filter(Boolean).pop();
  const numericId = Number(id);
  return Number.isNaN(numericId) ? null : numericId;
};

const formatPokemonName = (name: string): string =>
  name ? name.charAt(0).toUpperCase() + name.slice(1) : '';

export type PokemonPreview = {
  id: number;
  name: string;
  sprite: string;
};

const toPokemonPreview = (item: PokemonListItem): PokemonPreview | null => {
  const id = extractPokemonId(item.url);
  if (!id) return null;

  return {
    id,
    name: formatPokemonName(item.name),
    sprite: `${SPRITE_BASE_URL}/${id}.png`,
  };
};

const getNextOffset = (nextUrl: string | null): number | undefined => {
  if (!nextUrl) return undefined;
  try {
    const url = new URL(nextUrl);
    const offsetParam = url.searchParams.get('offset');
    if (!offsetParam) return undefined;
    const offset = Number(offsetParam);
    return Number.isNaN(offset) ? undefined : offset;
  } catch {
    return undefined;
  }
};

export const usePokemonInfinite = () => {
  const searchQuery = useSearchStore((s) => s.searchQuery);

  const query = useInfiniteQuery<PokemonListPage, Error>({
    queryKey: ['pokemon', POKEMON_LIMIT, searchQuery],
    queryFn: ({ pageParam = 0 }) => fetchPokemonPage(pageParam as number, searchQuery),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => getNextOffset(lastPage.next),
  });

  const pokemons = useMemo(() => {
    const pages = query.data?.pages ?? [];
    return pages
      .flatMap((page) => page.results.map(toPokemonPreview))
      .filter((pokemon): pokemon is PokemonPreview => Boolean(pokemon));
  }, [query.data]);

  return {
    ...query,
    pokemons,
  };
};
