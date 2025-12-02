import "./App.css";
import { data } from "./Mock/data";
import LoadCardList from "./Components/LoadCardList";

const App = () => {
  return (
    <div className="wrapper">
      <LoadCardList data={data} />
    </div>
  );
};

export default App;
