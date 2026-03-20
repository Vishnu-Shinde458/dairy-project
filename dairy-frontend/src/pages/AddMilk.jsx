import React, { useState,  } from 'react';
import axios from 'axios';

const AddMilk = () => {

  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [fat, setFat] = useState("");
  const [snf, setSnf] = useState("");
  const [date, setDate] = useState("");
 

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newEntry = {
      customerName,
      quantity,
      fat,
      snf,
      date,
    };
    try {
      const res = await axios.post(
        "http://localhost:5000/api/milk/add",
        newEntry
      );
      console.log(res.data);
      alert("Milk added successfully");


    // clear form
    setCustomerName("");
    setQuantity("");
    setFat("");
    setSnf("");
    setDate("");

  } catch (error) {
    console.error("Error:", error);
    
  }
};

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
  <h2 className="text-xl font-bold mb-4 text-center">Add Milk</h2>

  <form onSubmit={handleSubmit} className="space-y-3">
    <input
      className="border p-2 w-full rounded"
      placeholder="Customer Name"
      value={customerName}
      onChange={(e) => setCustomerName(e.target.value)}
    />

    <input
      className="border p-2 w-full rounded"
      placeholder="Quantity"
      value={quantity}
      onChange={(e) => setQuantity(e.target.value)}
    />

    <input
      className="border p-2 w-full rounded"
      placeholder="FAT"
      value={fat}
      onChange={(e) => setFat(e.target.value)}
    />

    <input
      className="border p-2 w-full rounded"
      placeholder="SNF"
      value={snf}
      onChange={(e) => setSnf(e.target.value)}
    />

    <input
      type="date"
      className="border p-2 w-full rounded"
      value={date}
      onChange={(e) => setDate(e.target.value)}
    />

    <button
      type="submit"
      className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
    >
      Add Entry
    </button>
  </form>
</div>
  );
};

export default AddMilk;