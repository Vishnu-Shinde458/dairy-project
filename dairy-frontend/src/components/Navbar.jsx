 import React from 'react'
 import { Link} from "react-router-dom";

 
 const Navbar = () => {
  return (
    <div className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">Dairy Management</h1>

      <div className="space-x-6">
        <a href="/" className="hover:underline">Dashboard</a>
        <a href="/add-milk" className="hover:underline">Add Milk</a>
        <a href="/records" className="hover:underline">Records</a>
      </div>
    </div>
  );
};

export default Navbar;