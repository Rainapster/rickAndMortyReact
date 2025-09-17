import { useEffect, useState } from "react";
import type { character } from "../models/characters.model";

export const useCharacter = (id: number| string) => {
  const [character, setCharacter] = useState<character>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/${id}`
        );
        const data: character = await response.json();
        setCharacter(data);
      } catch (error) {
        console.log(error, "errore durante il caricamento dei dati");
      }
    };
    fetchData();
  }, [id]);
  return character;
};
