import Delivery from "./sections/Delivery";
import Footer from "./sections/Footer";
import Homepage from "./sections/Homepage";
import Info from "./sections/Info";
import Menu from "./sections/Menu";
import Team from "./sections/Team";

//styles
import "./styles/index.css";

import "./styles/responsive.css";

function App() {
  return (
    <>
      <Homepage />
      <Info />
      <Delivery />
      <Menu />
      <Team />
      <Footer />
    </>
  );
}

export default App;
