import socialProps from "../models/socialComponent.model";
export const SocialComponent = ({ imagesSocial }: socialProps) => {
  return (
    <>
      {imagesSocial.map((image, index) => {
        return <img key={index} src={image} alt="social img" style={{width: 30, height:30}}/>;
      })}
    </>
  );
};
