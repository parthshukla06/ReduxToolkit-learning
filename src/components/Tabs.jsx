import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../Redux/feature/searchSlice'

const Tabs = () => {
    const tabs = ['photos', 'videos', 'gifs']
    const activeTab = useSelector((state) => state.search.activeTab)

    const dispatch = useDispatch()
  return (
    <div className='flex space-x-4'>
      {tabs.map(function(elem,idx) {
        return (
         <button
           className={`px-4 py-2 rounded-lg transition-colors ${activeTab === elem ? 'bg-blue-500 text-white' : 'bg-gray-800 hover:bg-gray-700'}`} 
           key={idx}
           onClick={() => dispatch(setActiveTab(elem))}>
            {elem}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
