export type info = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type originOrLocation = {
  name: string;
  url: string;
};

export type character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: originOrLocation;
  location: originOrLocation;
  image: string;        // URL immagine
  episode: string[];   // array di URL episodi
  url: string;
  created: string;     // ISO date string
};

export type charactersResponse = {
  info: info;
  results: character[];
};