 <div className="bg-blue-600 text-white p-4 flex justify-between">
  <h1 className="text-xl font-bold">Dairy Management</h1>

  <div className="space-x-4">
    <a href="/" className="hover:underline">Dashboard</a>
    <a href="/add" className="hover:underline">Add Milk</a>
    <a href="/records" className="hover:underline">Records</a>
  </div>
</div>
 
 import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";


import AddMilk from "./pages/AddMilk";
import Dashboard from "./pages/Dashboard";
import Records from "./pages/Records";

  function App () {
    return (
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route  path="?add-milk"  element={<AddMilk/>} />
        <Route path="/records" element={<Records />} />

             </Routes>
      
      </BrowserRouter>
    )
  };

  export default App;