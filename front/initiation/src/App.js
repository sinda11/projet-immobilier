import logo from './logo.svg';
import './App.css';

import Calculatrice from './calculatrice';
import Navbar from './Navbar/navbar';
import Counter from './Counter/counter';
import { BrowserRouter, Routes ,Route} from 'react-router-dom';
import Home from './Home/home';
import Users from './Users/users';

function App() {
  return (
    <div className="App">
<BrowserRouter>
<Routes>


<Route path='/' element={<Home/>}/>
<Route path='/calculatrice' element={<Calculatrice/>}/>
<Route path='/counter'element={<Counter/>}/>
<Route path='/users'element={<Users/>}/>


</Routes>
</BrowserRouter>

    </div>
    
  );
}

export default App;
