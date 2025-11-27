import {Routes,Route} from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import Homepage from './pages/Home';
import Editpage from './pages/Edit';
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>Meme-Generator</h1>
     
      <Routes>
        <Route path="/" element={ < Homepage />}  />
        <Route path="/edit" element={ < Editpage />}  />
      </Routes>
    </div>
  );
}

export default App;
