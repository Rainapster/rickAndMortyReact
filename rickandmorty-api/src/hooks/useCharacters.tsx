import { useEffect, useState } from "react";
import type { charactersResponse, character } from "../models/characters.model";

export const useCharacters = (page : number) => {
  const [characters, setCharacters] = useState<character[]>([]);
  const [pages, setTotalPage] = useState<number>(0)
  const [totalCharacter, setTotalCharacter] = useState<number>(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character?page=${page}`
        );
        const data: charactersResponse = await response.json();
        setCharacters(data.results);
        setTotalPage(data.info.pages)
        setTotalCharacter (data.info.count)
      } catch (error) {
        console.log(error, "errore durante il caricamento dei dati");
      }
    };
    fetchData();
  }, [page]);

  return {characters, pages, totalCharacter};
};
