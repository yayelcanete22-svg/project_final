import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import './App.css'
import Patient from './pages/Patient';
import Doctor from './pages/Doctor';
import Appointment from './pages/Appointment';
import HealthRecord from './pages/HealthRecord';
import Medication from './pages/Medication';
import Home from './pages/Home';
import Menu from './components/Menu';
import Dashboard from './pages/Dashboard';


function App() {

  return (
    <div className="App-content">
    <BrowserRouter>
    <Menu/>
    <Routes>
      <Route path="/" element= {<Home/>}/>
      <Route path="/patient" element= {<Patient/>}/>
      <Route path="/doctor" element= {<Doctor/>}/>
      <Route path="/Appointment" element= {<Appointment/>}/>
      <Route path="/healthrecord" element= {<HealthRecord/>}/>
      <Route path="/medication" element= {<Medication/>}/>
      <Route path="/dashboard" element= {<Dashboard/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
