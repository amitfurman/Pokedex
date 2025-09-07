import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONSTANTS } from '../constants/Api';
import { Pokemon } from '../types/pokemon';
import { PokemonApiResponse, PokemonListApiResponse, PokemonSpeciesApiResponse, PokemonListItem } from '../types/api';
import { formatPokemonId, formatName } from '../utils/formatUtils';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_CONSTANTS.POKEMON_BASE_URL,
  }),
  tagTypes: ['Pokemon'],
  keepUnusedDataFor: 60 * 60 * 24,
  refetchOnMountOrArgChange: 60,  
  refetchOnFocus: false,    
  endpoints: (builder) => ({
    
    getAllPokemon: builder.query<PokemonListItem[], void>({
      query: () => `?limit=${API_CONSTANTS.ALL_POKEMON_LIMIT}`,
      transformResponse: (response: PokemonListApiResponse) => response.results,
      providesTags: ['Pokemon'],
      keepUnusedDataFor: 60 * 60 * 24 * 7,
    }),
    
    getPokemonDetails: builder.query<Pokemon, string>({
      query: (name) => `/${name}`,
      transformResponse: (response: PokemonApiResponse): Pokemon => ({
        id: formatPokemonId(response.id),
        name: formatName(response.name),
        imageUrl: response.sprites.other['official-artwork'].front_default,
        height: response.height,
        weight: response.weight,
        species: {
          url: response.species.url,
        },
        stats: response.stats.map(stat => ({
          name: stat.stat.name,
          base_stat: stat.base_stat,
        })),
        types: response.types.map(type => ({
          name: type.type.name,
        })),
        abilities: response.abilities.map(ability => ({
          name: ability.ability.name,
          is_hidden: ability.is_hidden,
          slot: ability.slot,
        })),
      }),
      providesTags: (result, error, name) => [{ type: 'Pokemon', id: name }],
      keepUnusedDataFor: 60 * 60 * 24 * 3,
    }),

    getPokemonSpecies: builder.query<PokemonSpeciesApiResponse, string>({
      query: (url) => url,
      keepUnusedDataFor: 60 * 60 * 24 * 3,
      providesTags: (result, error, url) => [{ type: 'Pokemon', id: `species-${url}` }],
    }),
  }),
});

export const {
  useGetAllPokemonQuery,
  useGetPokemonDetailsQuery,
  useGetPokemonSpeciesQuery,
} = pokemonApi;

