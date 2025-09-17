import footerProps from "../models/footer.model";
import { useCharacters } from "../hooks/useCharacters";
export const Footer = ({
  location,
  episodes,
  children,
}: footerProps) => {
  const character = useCharacters(1)
  return (
    <>
      <div className="footer">
        <p>Personaggi Serie: {character.totalCharacter.toString()}</p>
        <p>{location}</p>
        <p>{episodes}</p>
        <div className="footerLogoSocial" style={{color:"white"}}>{children}</div>
        <p>copyrightText={"❮❯ by Axel Fuhrmann 2025"}</p>
      </div>
    </>
  );
};
