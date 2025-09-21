import { Route, Routes } from "react-router"
import AboutPage from "./pages/AboutPage"
import {HelpPage} from "./pages/HelpPage"// using explicit method in this page
import HomePage from "./pages/HomePage"

function App() {
  return(
  <div>
    <Routes>

    <Route path="/" element={<HomePage/>}/>

    <Route path="/help" element={<HelpPage/>}/>

    <Route path="/about" element={<AboutPage/>}/>

    </Routes>
  </div>
  )
}

export default App