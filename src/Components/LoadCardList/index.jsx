import Card from "../Card";
import CardTitle from "../CardElements/CardTitle";
import CardDescription from "../CardElements/CardDescription";
import CardImg from "../CardElements/CardImg";

const LoadCardList = ({ data }) => {
  return data.map(({id, imgSrc, imgAlt, title, description}) => {
    return (
      <Card key={id}>
        <CardImg imgSrc={imgSrc} imgAlt={imgAlt} />
        <CardTitle title={title} />
        <CardDescription description={description} />
      </Card>
    );
  });
};

export default LoadCardList;