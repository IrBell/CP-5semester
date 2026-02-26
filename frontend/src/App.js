import logo from './logo.svg';
import React from 'react';
import {BrowserRouter as Router,Routes,Route, Navigate} from 'react-router-dom'
import ObjectList from './components/ObjectList';
import AdminPage from './pages/AdminPage'
import './App.css';
function App() {
  
return (
  <Router>
  <div className="App">
    <Routes>
      <Route path="/" element={<ObjectList/>}/>
      <Route path="*" element={<Navigate to="/"/>}/>
      <Route path="/admin" element={<AdminPage/>}/>
    </Routes>
  </div>
  </Router>
);
  
}

export default App;
