import { useState } from "react";
import { useCharacters } from "../hooks/useCharacters";
import { Link } from "react-router-dom";
// import { character } from "../models/characters.model";

const CardComponent = () => {
  const [page, setPage] = useState(1);
  const characters = useCharacters(page);
  {
    console.log(characters);
  }
  const nextPage = () => {
    console.log(characters.pages);
    const max = characters.pages;
    setPage(page < max ? page + 1 : max);
  };
  const prevPage = () => {
    setPage(page <= 1 ? 1 : page - 1);
  };

  return (
    <>
      {
        <div className="cards">
          {characters.characters.map((character) => (
            <div key={character.id} className="card">
              <Link to={`/personaggi/${character.id}`}>
                <p>{character.name}</p>
                <img
                  className="imageCard"
                  src={character.image}
                  alt={character.name}
                />
              </Link>
            </div>
          ))}
        </div>
      }
      <div className="optionPage">
        <div className="selectionButton">
          <button onClick={nextPage}>Pagina +</button>
          <div className="counterPage">
            <p>
              {page} / {characters.pages}
            </p>
          </div>
          <button onClick={prevPage}>Pagina -</button>
        </div>
      </div>
    </>
  );
};

export default CardComponent;
