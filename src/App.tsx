import {BrowserRouter, Routes, Route} from "react-router-dom";
import Home from "./pages/home";
import SignIn from "./pages/Sign-up";
import SignUp from "./pages/Sign-up";
import MyCart from "./pages/my-cart";
import NotFound from "./pages/NotFound";


export default function App() {
  return (    
      <BrowserRouter> 
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="*" element={<NotFound />}/>
            <Route path="/signin" element={< SignIn />}/>
            <Route path="/signup" element={< SignUp />}/>
            <Route path="/mycart" element={< MyCart />}/>
        </Routes>      
      </BrowserRouter>
  );
}

