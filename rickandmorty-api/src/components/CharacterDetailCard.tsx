import { useNavigate, useParams } from "react-router-dom";
import { useCharacter } from "../hooks/useCharacter";
const CharacterDetailCard = () => {
  const { id } = useParams<{ id: string }>();
  const character = useCharacter(id ? Number(id) : 0);
  const navigate = useNavigate();

  return (
    <>
      <div className="card">
        <img src={character?.image} alt={character?.name} />
        <div className="info">
          <h2>{character?.name}</h2>
          <p>Status: {character?.status}</p>
          <p>Specie: {character?.species}</p>
          <p>Genere: {character?.gender}</p>
          <p>Origine: {character?.origin?.name}</p>
          <p>Posizione attuale: {character?.location?.name}</p>
          <p>
            Apparizioni episodi:
            {character?.episode?.length ?? 0}
          </p>
        </div>
        <button onClick={() => navigate(-1)}>Indietro</button>
      </div>
    </>
  );
};

export default CharacterDetailCard;
