import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const CreateNotes = () => {
    const navigate = useNavigate();

    const [title,setTitle]=useState('')
    const [paragraph,setParagraph]=useState('')

    const handelsubmit= async (e,res)=>{
        e.preventDefault()
        
        try {
            const response=await axios.post(`${import.meta.env.VITE_API_URL}/notes/create`,{
                title,paragraph,
            })
            console.log(response.data)
            
        } catch (error) {
            console.error(" Error creating note:", error);
        }
        setTitle('')
        setParagraph('')

    }


  return (
     <div className="min-h-screen bg-gray-100 flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-6">📝 Create a New Note</h1>

      <form
        onSubmit={handelsubmit}
        className="bg-white shadow-md rounded-lg p-8 w-full max-w-lg border border-gray-200"
      >
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Title</label>
          <input
            type="text"
            placeholder="Enter your note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border rounded-md outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Paragraph</label>
          <textarea
            rows="5"
            placeholder="Write your note here..."
            value={paragraph}
            onChange={(e) => setParagraph(e.target.value)}
            className="w-full p-3 border rounded-md outline-none resize-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
          ></textarea>
        </div>

      
        <button
          type="submit"
          className="w-full bg-green-600 text-white font-semibold py-3 rounded-md hover:bg-green-700 transition"
        >
          Add Note
        </button>
      </form>

      <button
        onClick={() => navigate("/show")}
        className="mt-6 text-blue-600 hover:underline font-medium"
      >
        🔙 Go Back to All Notes
      </button>
    </div>
  );
}

export default CreateNotes
