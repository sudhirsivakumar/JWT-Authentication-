import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Signup from "./pages/signup";
import Home from "./pages/Home";
import Loginload from "./pages/loginload";
import Users from "./pages/users";
// import Pass from "./pages/pass";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/loginload" element={<Loginload />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/home" element={<Home />} /> */}
        <Route path="/users" element={<Users />} />
        {/* <Route path="/passwords" element={<Pass />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
