
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import "bootstrap/dist/css/bootstrap.min.css";
// import Logout from './Compo/Logout.tsx'
// import Username from './Compo/Username.tsx'
// import Password from './Compo/Password.tsx'
// import Login from './Compo/Login.tsx'
import {Login, Logout, Password, Username} from './Compo/auth'
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
<Routes>
  <Route path='/' element={<App/>}/>
  <Route path='/Login' element={<Login/>}/>
  <Route path='/Logout' element={<Logout/>}/>
  <Route path='/Username' element={<Username/>}/>
  <Route path='/Password' element={<Password/>}/>
</Routes>
 
  </BrowserRouter>,
)
