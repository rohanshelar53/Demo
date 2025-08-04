
import axios from 'axios';
import { CharacterAPIResponse, Character } from '../types/character';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const fetchCharacters = async (page: number): Promise<CharacterAPIResponse> => {
  const { data } = await axios.get(`${BASE_URL}/character`, { params: { page } });
  return data;
};

export const fetchCharacterById = async (id: string): Promise<Character> => {
  const { data } = await axios.get(`${BASE_URL}/character/${id}`);
  return data;
};
