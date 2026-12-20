import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HtmlBody from './pages/HtmlBody';
function App() {
  return (
    <BrowserRouter>
        <Routes>
			<Route path="/" element={<HtmlBody />} />
			<Route path="/HtmlBody" element={<HtmlBody />} />
        </Routes>
    </BrowserRouter>
  );
}
export default App;