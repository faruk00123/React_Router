
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Dashboard} from './components/Dashboard.jsx'
import DashboardAbout from './components/DashboardAbout.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>

      <Route element={<App/>}>
        <Route index element={<div>Home</div>}/>
        <Route path='/about' element={<div>About</div>}/>
        <Route path='/block' element={<div>Block</div>}/>
        <Route path='/contact' element={<div>Contact</div>}/>
      </Route>

     
      <Route path='dashboard' element={<Dashboard/>}>
        <Route index element={<div>Welcome Dashboard</div>}/>
        <Route path='aboutMe' element={<DashboardAbout/>}/>
        <Route path='contactMe' element={<div>Dashboard Contact</div>}/>
        <Route path='cart' element={<div>Dashboard Cart</div>}/>
        <Route path='myCv' element={<div>My Propetion CV</div>}/>
      </Route>

    </Routes>
  </BrowserRouter>
)
