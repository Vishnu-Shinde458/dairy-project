

import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios';

const Records = () => {
    const [entries, setEntries] = useState([]);
    const [editData, setEditData] = useState(null);

     useEffect(() => {
        axios.get("http://localhost:5000/api/milk/all")
        .then((res) => {
            setEntries(res.data)
        })
        .catch((err) => {
            console.log("Error:", err);
            
        });
     },[]);
     const handleDelete = (id) => {
        axios 
        .delete(`http://localhost:5000/api/milk/delete/${id}`)
        .then(() => {
            alert("Deleted Successfully");

            setEntries(entries.filter((item) => item.id !== id));
        })
        .catch((err) => {
            console.log("Error:", err);
            
        })
     }
     const handleEdit = (item) => {
        setEditData({
            id: item.id,
            customerName: item.customerName || "",
            quantity : item.quantity || "",
            fat :item.fat || "",
            snf: item.snf || "",
            date: item.date || "",
        })
     }
     const handleUpdate = () => {
        const updateData = {
            customerName:editData.customerName || "",
            quantity: Number(editData.quantity),
    fat: Number(editData.fat),
    snf: Number(editData.snf), // 🔥 IMPORTANT
    date: editData.date?.split("T")[0], 
        };
        console.log("Sending data:", updateData)
        axios.put(`http://localhost:5000/api/milk/update/${editData.id}`, updateData
        )
        .then(() => {
            alert("Updated Successfully");

            setEntries(
                entries.map((item) => item.id === editData.id ? {...item, ...updateData} : item
            )
            );
            setEditData(null);
        })
        .catch((err) => {
            console.log("Error:", err);
            
        });
     }
  return (
   <div className="p-6 max-w-4xl mx-auto">
  <h2 className="text-2xl font-bold mb-4 text-center">
    Milk Records
  </h2>

  {entries.length === 0 ? (
    <p className="text-center text-gray-500">No records found</p>
  ) : (
    <div className="grid gap-4">
      {entries.map((item) => (
        <div
          key={item.id}
          className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center"
        >
          <div>
            <p className="font-semibold text-lg">{item.customerName}</p>
            <p className="text-gray-600 text-sm">
              {item.quantity}L | FAT: {item.fat} | SNF: {item.snf}
            </p>
            <p className="text-gray-400 text-xs">
              {item.date?.split("T")[0]}
            </p>
          </div>

          <div className="space-x-2">
            <button
              onClick={() => handleEdit(item)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )}

  {/* Edit Form */}
  {editData && (
    <div className="mt-6 bg-gray-100 p-4 rounded-lg shadow">
      <h3 className="text-lg font-bold mb-3">Edit Record</h3>

      <div className="grid gap-2">
        <input
          className="border p-2 rounded"
          value={editData.customerName}
          onChange={(e) =>
            setEditData({ ...editData, customerName: e.target.value })
          }
        />

        <input
          className="border p-2 rounded"
          value={editData.quantity}
          onChange={(e) =>
            setEditData({ ...editData, quantity: e.target.value })
          }
        />

        <input
          className="border p-2 rounded"
          value={editData.fat}
          onChange={(e) =>
            setEditData({ ...editData, fat: e.target.value })
          }
        />

        <input
          className="border p-2 rounded"
          value={editData.snf}
          onChange={(e) =>
            setEditData({ ...editData, snf: e.target.value })
          }
        />

        <input
          type="date"
          className="border p-2 rounded"
          value={editData.date?.split("T")[0]}
          onChange={(e) =>
            setEditData({ ...editData, date: e.target.value })
          }
        />

        <button
          onClick={handleUpdate}
          className="bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Update
        </button>
      </div>
    </div>
  )}
</div>
  )
}

export default Records;
