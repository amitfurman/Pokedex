import { useMemo } from 'react';
import { useGetAllPokemonQuery } from '../services/ApiService';
import { formatName, formatPokemonId } from '../utils/formatUtils';
import { extractIdFromUrl } from '@/utils/urlUtils';
import { SortType } from '../types/pokemon';

export const useFilterPokemon = (searchQuery: string, sortType: SortType | null = null) => {
  const { data: allPokemon = [], isLoading, error } = useGetAllPokemonQuery();
  
  const processedPokemon = useMemo(() => {
    return allPokemon.map(pokemon => {
      const pokemonId = extractIdFromUrl(pokemon.url);
      
      return {
        ...pokemon,
        searchableId: formatPokemonId(pokemonId),
        searchableName: formatName(pokemon.name).toLowerCase(),
        id: pokemonId,
      };
    });
  }, [allPokemon]);

  const filteredPokemon = useMemo(() => {
    let result = processedPokemon;
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = processedPokemon.filter(pokemon => 
        pokemon.searchableName.includes(query) || 
        pokemon.searchableId.includes(query)
      );
    }

    if (sortType) {
      result = [...result].sort((a, b) => {
        switch (sortType) {
          case 'name-asc':
            return a.searchableName.localeCompare(b.searchableName);
          case 'name-desc':
            return b.searchableName.localeCompare(a.searchableName);
          default:
            return 0;
        }
      });
    }

    return result;
  }, [processedPokemon, searchQuery, sortType]);

  return { filteredPokemon, isLoading, error };
};


