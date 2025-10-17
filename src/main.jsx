import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TodoApp from './Components/TodoApp'
import TodoContext from './Context/TodoContext'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TodoContext>
      <TodoApp/>
    </TodoContext>
  </StrictMode>
)
