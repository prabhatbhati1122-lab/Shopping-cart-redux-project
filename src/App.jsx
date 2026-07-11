import { useDispatch } from "react-redux";
import Lecture1Header from "./lecture1header";
import Lecture1product2 from "./lecture1product2";
import { clearAllItem } from "./redux-toolkit/slice";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Lecture1cart from "./lecture1cart";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <BrowserRouter>
        <Lecture1Header />
        <br />
        
        <Routes>
          <Route path="/" element={<Lecture1product2 />}></Route>
          <Route path="/cart" element={<Lecture1cart />} />
        </Routes>
        
        
      </BrowserRouter>
    </>
  );
}

export default App;
