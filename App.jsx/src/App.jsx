import {useState} from 'react'
import './App.css'

function App() {
     const [inputValue, setInputValue] = useState ("");
      const [tasks, setTasks] = useState([]);

      const addTask =() =>{
        if (inputValue.trim() === "") return;
           //adding task
         setTasks([...tasks, inputValue]);
          //clearing task
         setInputValue("");
       };

        //removing
       const deleteTask= (indexToDelete) => {
          const newTasks = tasks.filter((_,index) => index !== indexToDelete);
          setTasks (newTasks);
        };

  return(
    <div className="max-w-5xl mx-auto p-8 text-center bg-gradient-to-br from-[#E1DEE3] to-[#DEC3BE]  rounded-4xl">
      <h1 class="font-[Open_Sans] text-4xl md:text-5xl text-[#3A4F41] font-bold subpixel-antialiased animated-dots mb-10">TaskMaster</h1>
      <div className="flex flex-col md:flex-row gap-8 justify-between items-start">
        <div className="flex-1 max-w-md w-full">
          <div className='input-group bg-white p-6 rounded-xl shadow-md border border-[#D5A18E]'>
            <input class='w-full p-4 text-lg border-2 border-[#D5A18E] rounded-xl focus:border-[#3A4F41] focus:ring-2 focus:ring-[#3A4F41]/20 outline-none transition-all duration-300' type="text"
            placeholder='Enter a task...'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            />
            <div class='my-4'></div>
            <button class="w-full py-4 bg-gradient-to-r from-[#D5A18E] to-[#DEC3BE] hover:from-[#3A4F41] hover:to-[#B9314F] text-white font-semibold rounded-xl shadow-md transition-all duration-300 transform hover:scale-[1.02]" onClick={addTask}>Add Task</button>
          </div>
        </div>
        
        <div className="flex-1 max-w-lg w-full text-left">
          <div className="bg-white p-6 rounded-xl shadow-md border border-[#D5A18E] h-full">
            <h2 className="text-xl font-semibold text-[#3A4F41] mb-4 pb-2 border-b border-[#D5A18E]">Your Tasks</h2>
            <ul className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {tasks.map((task, index) =>(
                <li class= 'flex items-center justify-between gap-4 p-4 bg-[#E1DEE3] hover:bg-[#DEC3BE] rounded-lg border border-[#D5A18E] transition-all duration-200 group' key={index}>
                  <span class="flex-1 text-[#3A4F41] font-medium">{task}</span>
                  <button class= 'ml-auto bg-gradient-to-r from-[#B9314F] to-[#D5A18E] hover:from-[#3A4F41] hover:to-[#B9314F] text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 transform hover:scale-[1.03]'
                  onClick={()=> deleteTask(index)}>
                      Delete
                  </button>
                </li>
              ))}
              {tasks.length === 0 && (
                <li className="text-center text-[#3A4F41] py-8 italic">No tasks yet. Add your first task!</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
export default App