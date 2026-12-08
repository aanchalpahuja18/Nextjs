"use client"
import React, { useEffect, useState } from 'react'

interface Todo {
    userId: number,
    id: number,
    title: string,
    completed: boolean
}

const Client = () => {

    const [todo, setTodo ] = useState<Todo | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

                if(!response.ok){
                    throw new Error("Error while fetching the data....")
                }

                const data = await response.json();
                setTodo(data);
            } catch (error) {
                if(error instanceof Error){
                    setError(error.message)
                }
            }
            finally{
                setLoading(false)
            }
        }
        fetchData();
    }, [])

    if(loading) {
        return <div>Loading....</div>
    }

    if(error){
        return <div>Error: {error}</div>
    }
    
    if(todo) {
        return (
            <div>
                <h1>Todo:</h1>
                <p><strong>ID: {todo.id}</strong></p>
                <p><strong>Title: {todo.title}</strong></p>
                <p><strong>Completed: {todo.completed ? "Yes" : "No"}</strong></p>
            </div>
        )
    }
    return null;
}

export default Client