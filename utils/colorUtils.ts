import { Colors } from '../constants/Colors';

/**
 * Gets the color for a Pokemon type from the Colors constants
 * @param type - The Pokemon type name (e.g., 'fire', 'water', 'grass')
 * @returns The hex color string for the type
 */
export const getTypeColor = (type: string): string => {
  return Colors.typeColors[type as keyof typeof Colors.typeColors] || Colors.typeColors.normal;
};
