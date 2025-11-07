import HomePage from "./pages/HomePage/HomePage";
import CategoryPage from "./pages/CategorePage/CategoryPage";
import DefaultPage from "./pages/DefaultPage/DefaultPage";
import CartPage from "./pages/CartPage/CartPage";
import Header from "./component/Header/Header";
import { BrowserRouter, Routes, Route} from "react-router-dom";



function App() {
  return (
    <BrowserRouter>
    <Header/>
    </BrowserRouter>
  );
}

export default App;
