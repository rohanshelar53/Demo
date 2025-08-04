
export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  [key: string]: any;
}

export interface CharacterAPIResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Character[];
}
