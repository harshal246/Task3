
import { BrowserRouter,Route,Routes } from 'react-router-dom';import { Signup} from './Pages/signup';
import { Home } from './Pages/Home';
import { Login } from './Pages/Login';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Signup/>}/>
      <Route path='/Home' element={<Home/>}/>
      <Route path='/Login' element={<Login/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
