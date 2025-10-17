import React, { useContext, useState } from "react";
import { todoContext } from "../Context/TodoContext";

export default function TodoApp() {
  const [input, setInput] = useState("");
  const {todo, setTodo} = useContext(todoContext);
  const [updateTodo,setUpdateTodo] = useState(null);

  let handleTodo = () => {
    // if (input.trim() === "") return alert("please write semothing");

    if (updateTodo!==null) { //update method
      let updateTodoList = [...todo];
      if (updateTodoList.some((v,i)=>v.text.toLowerCase()===input.toLowerCase() && i!==updateTodo) ){
        return alert("todo already exists!..")
      }
      updateTodoList[updateTodo].text = input;
      setTodo(updateTodoList);
      setInput('');
      setUpdateTodo(null);
      return;
    }

    if (todo.some((v) => v.text.toLowerCase() === input.toLowerCase())) {
      return alert("task already exist..");
    }
    
    const newTodo =([...todo, {text:input , completed:false}]);
    setTodo(newTodo)
    // console.log(newTodo);
    setInput("");
  };

  let deleteTodoData = (index) => {
    console.log(index);
   let confirmDelete = window.confirm("are you sure to delete task!");
   if (confirmDelete) {
     let filterTodo = todo.filter((v, i) => i != index);
     setTodo(filterTodo);
   }
  };

  let ToggleTodo=(index)=>{
    let updateTask = [...todo];
    updateTask[index].completed = !updateTask[index].completed;
    if (updateTask[index].completed) {
      alert("Task Completed!.")
    }
    else{
      alert("Not Completed Task!.")
    }
    setTodo(updateTask)
  }

  //update method
  let updateTodoData=(index)=>{
    if (todo[index].completed) {
      alert("Cannot edit a completed task! ❌")
      return;
    }
    setInput(todo[index].text);
    setUpdateTodo(index)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="max-w-[450px] p-5 bg-blue-500 w-full ">
        <h1 className="text-center text-white font-semibold text-[30px] mb-[30px] ">
          Todo App
        </h1>
        <div>
          <input
            type="text"
            placeholder="write something here..."
            className="outline-none py-2 w-[70%] px-3 text-[20px] "
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            onClick={handleTodo}
            disabled={input.trim()===""}
            className={`py-2 px-4 w-[27% ml-3 text-white text-[20px] ${input.trim()==="" ? "bg-gray-400 cursor-not-allowed" : "bg-orange-700"} ` }
          >
           {updateTodo==null? "Add" : "update"}
          </button>
        </div>

        <div className="mt-4">
          <ul>
            {todo.length === 0 ? (
              <p className="text-[20px] text-red-900 font-semibold text-center ">
                No task added yet...
              </p>
            ) : (
              todo.map((v, index) => {
                return (
                  
                    <li
                      key={index}
                      className="bg-slate-900  p-3 text-[20px] mb-4 text-white flex justify-between items-center "
                    >
                     <span className={v.completed? "line-through text-gray-500 ":""}>
                      {v.text}</span> 
                      <div>
                        <input type="checkbox" className="w-5 h-5 " checked={v.completed}  onChange={()=>ToggleTodo(index)} />
                        <button onClick={()=>updateTodoData(index)}> ✏️</button> |
                        <button onClick={() => deleteTodoData(index)}>🗑️</button>
                      </div>
                    </li>
                  
                );
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
