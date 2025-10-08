import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import Intro from './components/intro';
import Dashboard from './components/dashboard';
import Semester from "./components/semester";
import Subject from "./components/subject";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/semester/:semId" element={<Semester />} />
        <Route path="/subject/:subjectName" element={<Subject />} />
      </Routes>
    </Router>
  );
}

export default App;

