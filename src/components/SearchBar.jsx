import React, {useState} from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../Redux/feature/searchSlice';


const SearchBar = () => {
    
    const [text, setText] = useState('');
    
    const dispatch = useDispatch()

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(setQuery(text));
        setText('');
    }


  return (
    <div>
      <form onSubmit={(e) => submitHandler(e)} className="flex bg-(--c1) items-center justify-center mt-10">
        <input 
        value={text} onChange={(e) => setText(e.target.value)}
        required type="text" placeholder="Search..." className="bg-gray-800 text-white p-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="submit" className="active:scale-0.95 cursor-pointer bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg ml-2">Search</button>
      </form>
    </div>
  )
}

export default SearchBar
