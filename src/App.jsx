import axios from "axios";
import { useEffect, useState } from "react";
import Cards from "./components/Cards";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  async function getData() {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    setUserData(response.data);
  }

  useEffect(function() {
    getData()
  }, [index])

  let printUserData = <h3 className="text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif">Loading...</h3>;

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <Cards elem={elem}/>
      );
    });
  }

  return (
    <div className="bg-gray-900 text-white h-screen overflow-auto pt-5 font-sans">
      <h1 className="text-center font-bold text-4xl p-4">Gallary</h1>
      <div className="flex justify-center items-center h-[75%] flex-wrap gap-4 p-2">      
        {printUserData}
      </div>

      <div className="flex justify-center items-center p-10 gap-6">
        <button 
        style={{opacity:index == 1? 0.5 : 1}}
        className="bg-amber-400 rounded-4xl px-4 py-2 font-semibold text-black text-sm cursor-pointer active:scale-95"
        onClick={() => {
          if(index>1)
            setIndex(index-1)
            setUserData([])
        }}
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button 
        className="bg-amber-400 rounded-4xl px-4 py-2 font-semibold text-black text-sm cursor-pointer active:scale-95"
        onClick={() => {
          setIndex(index+1)
          setUserData([])
        }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
