import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

const EditNote = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState({ title: '', paragraph: '' })

  // Fetch existing note data
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/notes/show/${id}`)
        setNote({
          title: res.data.title,
          paragraph: res.data.paragraph
        })
      } catch (error) {
        console.log('Error fetching note:', error)
      }
    }
    fetchNote()
  }, [id])

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target
    setNote(prev => ({ ...prev, [name]: value }))
  }

  // Handle update
  const handleUpdate = async () => {
    try {
      navigate('/')
      const res = await axios.put(`${import.meta.env.VITE_API_URL}/notes/edit/${id}`, note)
    
     
    } catch (error) {
      console.error('Error updating note:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">✏️ Edit Note</h1>

      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4">
        <input
          type="text"
          name="title"
          value={note.title||""}
          onChange={handleChange}
          placeholder="Enter title"
          className="w-full border border-gray-300 p-2 rounded"
        />
        <textarea
          name="paragraph"
          value={note.paragraph||""}
          onChange={handleChange}
          placeholder="Enter paragraph"
          className="w-full border border-gray-300 p-2 rounded h-32"
        ></textarea>

        <div className="flex justify-between">
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600 transition"
          >
            Save
          </button>
          <button
            onClick={() => navigate('/show')}
            className="bg-gray-400 text-white px-5 py-2 rounded hover:bg-gray-500 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default EditNote
