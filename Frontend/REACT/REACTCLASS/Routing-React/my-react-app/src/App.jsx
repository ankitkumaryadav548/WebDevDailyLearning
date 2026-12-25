//static routing 
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./page/Home"
import About from "./page/About"
import Login from "./page/Login"
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/Login"
          element={<Login />}
        />
        <Route
          path="/About"
          element={<About />}
        />

      </Routes>
    </BrowserRouter>
  )
}
export default App
