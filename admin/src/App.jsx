import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/Login"
import Signup from "./pages/SignUp"
import Dashboard from "./pages/Dashboard";


function App(){
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<Header />}>
          <Route path="/" element={<Login />} />
           {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          </Route>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App