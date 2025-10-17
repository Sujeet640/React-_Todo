import React, { createContext, useEffect, useState } from 'react'
export const todoContext = createContext();

export default function TodoContext({children}) {

    let oldTodoData = JSON.parse(localStorage.getItem('addTodo')) ?? []

    let [todo,setTodo] = useState(oldTodoData);

    let exportTodo = {todo,setTodo}

    useEffect(()=>{
        localStorage.setItem('addTodo', JSON.stringify(todo));
    },[todo])

  return (
    <todoContext.Provider value={exportTodo}>
        {children}
    </todoContext.Provider>
  )
}
