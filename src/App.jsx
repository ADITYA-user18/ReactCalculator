import React,{useState} from "react";

const App = () => {
  const [Inputs, setInputs] = useState('')


  function Clicker(val){
    setInputs((prev)=>prev+val)
  }

  function Clearer(){
    setInputs('')
  }

  function SingleDeleter(){
  setInputs(Inputs.slice(0,-1))
  }

  function mainLogic(){
    setInputs(eval(Inputs))
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-80 bg-gray-800 p-4 rounded-2xl shadow-lg">
        {/* Display */}
        <div className="bg-gray-700 text-white text-right text-3xl font-mono p-4 rounded-lg mb-4 h-20 flex items-end justify-end " >
          {Inputs}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <button className="col-span-2 bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-500" onClick={Clearer}>
            AC
          </button>
          <button className="bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-500" onClick={SingleDeleter}>
            DEL
          </button>
          <button className="bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-400" onClick={()=>Clicker('/')}>
            ÷
          </button>

          {/* Row 2 */}
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('7')}>7</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('8')}>8</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('9')}>9</button>
          <button className="bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-400" onClick={()=>Clicker('*')}>
            ×
          </button>

          {/* Row 3 */}
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('4')}>4</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('5')}>5</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('6')}>6</button>
          <button className="bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-400" onClick={()=>Clicker('-')}>
            −
          </button>

          {/* Row 4 */}
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('1')}>1</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('2')}>2</button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('3')}>3</button>
          <button className="bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-400" onClick={()=>Clicker('+')}>
            +
          </button>

          {/* Row 5 */}
          <button className="col-span-2 bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('0')}>
            0
          </button>
          <button className="bg-gray-700 text-white py-3 rounded-lg hover:bg-gray-600" onClick={()=>Clicker('.')}>.</button>
          <button className="bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-400" onClick={mainLogic}>
            =
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
