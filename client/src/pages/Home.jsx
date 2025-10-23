import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import Navabar from './Navabar'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'

function Home() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [todos, setTodos] = useState([])

  // Add a new todo
  const addtodohandler = async () => {
    if (!title || !description) {
      toast.error("Please fill both title and description!")
      return
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/todo/",
        { title, description },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      )
      toast.success(`Saved successfully! ${res.data.message || ''}`)

      // Add the new todo to the state immediately
      setTodos(prev => [...prev, res.data.todo])

      // Clear input fields
      setTitle("")
      setDescription("")
    } catch (err) {
      console.error(err)
      toast.error(err.response?.data?.message || "Something went wrong!")
    }
  }

  useEffect(() => {
  const fetchtodo = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/todo/", {
        withCredentials: true,  // ✅ send auth cookie/token
      });
      console.log(res.data);
      setTodos(res.data.todos); // ✅ show all old todos
    } catch (err) {
      console.log("Fetch error:", err);
      toast.error(err.response?.data?.message || "Unauthorized access!");
    }
  };
  fetchtodo();
}, []);


  return (
    <div className="p-5">
      <Navabar />

      {/* Input Fields */}
      <div className='flex flex-col sm:flex-row items-center gap-5 mt-5'>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Add a new todo..."
          className='w-full sm:w-1/4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a description..."
          className="w-full sm:w-1/2 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <Button onClick={addtodohandler}>Add Todo 🚀</Button>
      </div>

      {/* Todos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <Card key={todo._id} className="hover:scale-105 transition-transform duration-300 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg font-bold">{todo.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-700">{todo.description}</CardDescription>
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">No todos yet. Add one above!</p>
        )}
      </div>
    </div>
  )
}

export default Home
