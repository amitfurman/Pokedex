export interface Pokemon {
  id: string;
  name: string;
  imageUrl: string;
  height: number;
  weight: number;
  species: {
    url: string;
  };
  stats: {
    name: string;
    base_stat: number;
  }[];
  types: {
    name: string;
  }[];
  abilities: {
    name: string;
    is_hidden: boolean;
    slot: number;
  }[];
}

export type SortType = 'name-asc' | 'name-desc';