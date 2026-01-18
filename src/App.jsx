import React, { useReducer } from 'react'

const App = () => {
  const initalvalue=0
   const makereduce=(state,action)=>{
    switch(action.type){
      case "increment": return state+1
       case "decrement": return state-1
        case "reset": return 0
        default:
          return state

    }

   }

   const[count,dispatch]= useReducer(makereduce,initalvalue)
  return (
    <div>
      <h2> make reducer {count}</h2>
      <button onClick={()=>dispatch({type:'increment'})}>increment</button><br/>
       <button onClick={()=>dispatch({type:'decrement'})}>decrement</button><br/>
        <button onClick={()=>dispatch({type:'reset'})}>reset</button>
    </div>
  )
}

export default App