import { Routes, Route } from "react-router-dom";
import CreateNotes from './pages/CreateNotes';
import ShowNotes from "./pages/ShowNotes";
import Edit from "./pages/edit";


const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<CreateNotes/>}/>
        <Route path='/show' element={<ShowNotes/>}/>
        <Route path="/edit/:id" element={<Edit/>}/>
      </Routes>
      
    </div>
  )
}

export default App
