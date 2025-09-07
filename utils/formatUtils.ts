import { PokemonSpeciesApiResponse } from '../types/api';

/**
 * Formats Pokemon ID with leading zeros for display (e.g., 1 -> "001", 25 -> "025", 150 -> "150")
 */
export const formatPokemonId = (id: number): string => {
    return String(id).padStart(3, '0');
};

/**
 * Formats text by replacing hyphens with spaces and capitalizing each word
 * (e.g., "slowpoke-galar" -> "Slowpoke Galar", "solar-power" -> "Solar Power")
 */
export const formatName = (name: string): string => {
    return name
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

/**
 * Formats Pokemon height from hectometers to meters (e.g., 7 -> "0.7 m", 10 -> "1 m")
 */
export const formatHeight = (height: number): string => {
  const meters = height / 10;
  return `${meters % 1 === 0 ? meters.toFixed(0) : meters.toFixed(1)} m`;
};

/**
 * Formats Pokemon weight from hectograms to kilograms (e.g., 69 -> "6.9 kg", 100 -> "10 kg") 
 */
export const formatWeight = (weight: number): string => {
  const kilograms = weight / 10;
  return `${kilograms % 1 === 0 ? kilograms.toFixed(0) : kilograms.toFixed(1)} kg`;
};

/**
 * Formats Pokemon species flavor text by extracting English text and cleaning it up
 * (removes line breaks and extra spaces)
 */
export const formatFlavorText = (flavorTextEntries: PokemonSpeciesApiResponse['flavor_text_entries']): string => {
  const englishEntry = flavorTextEntries?.find(
    (entry) => entry.language.name === 'en'
  );
  return englishEntry?.flavor_text?.replace(/[\f\n]/g, ' ').replace(/\s+/g, ' ').trim() || 'No description available';
};
