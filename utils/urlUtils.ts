import { API_CONSTANTS } from "@/constants/Api";

export const extractIdFromUrl = (url: string): number => {
    return parseInt(url.split(API_CONSTANTS.POKEMON_BASE_URL + '/')[1]);
  };