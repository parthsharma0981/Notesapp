import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const ShowNotes = () => {

    const [data ,setData]=useState([])
    const navigate = useNavigate();
    
    const handleDelete=async (id)=>{
      try {
        const res=await axios.delete(`${import.meta.env.VITE_API_URL}/notes/delete/${id}`)
        setData((prev) => prev.filter((note) => note._id !== id))
        navigate('/show')
        
      } catch (error) {
        console.log('internal server error')
      }
    }

    const handleEdit=async (item,id)=>{
      navigate(`/edit/${id}`)
    }


     useEffect(() => {
        const fetchNotes=async ()=>{
        try {
            const response= await axios.get(`${import.meta.env.VITE_API_URL}/notes/show`)
            setData(response.data.notes || response.data)
        } catch (error) {
            console.log('internal server error front')
        }
    }
    fetchNotes()
    }, []); 




  return (

  <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">📝 All Notes</h1>

      {data.length === 0 ? (
        <p className="text-gray-500 text-lg">No notes found 😢</p>
      ) : (
        <div className="w-full max-w-3xl space-y-4">
          {data.map((item, index) => (
            <div
              key={item._id || index}
              className="bg-white p-5 rounded-lg shadow-md hover:shadow-xl transition-all border border-gray-200"
            >
              
              <h2 className="text-xl font-semibold text-blue-600 mb-2">
                {item.title || "Untitled Note"}
              </h2>

            
              <p className="text-gray-800 text-base leading-relaxed mb-4">
                {item.paragraph || "No paragraph content"}
              </p>

              
              <div className="flex gap-3">
                <button
                  onClick={() => handleEdit(item,item._id)
                  }
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    
      <button
        onClick={()=>navigate('/')}
        className="mt-10 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        🏠 Go Back Home
      </button>
    </div>
  );
}
export default ShowNotes
