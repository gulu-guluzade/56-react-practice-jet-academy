const CardImg = ({ imgSrc, imgAlt }) => {
  return (
    <div className="card-img-wrap">
      <img src={imgSrc} alt={imgAlt} />
    </div>
  );
};

export default CardImg;
