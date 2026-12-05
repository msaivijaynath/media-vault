// import React from 'react'

import { useDispatch, useSelector } from "react-redux"
import { setactiveTab } from "../redux/features/searchSlice"

const Tabs = () => {
    const tabs = ['photos','videos','GIFs']

    const activetab = useSelector((state) => state.search.activeTab)
    const dispatch = useDispatch()

  return (
    <div className="flex gap-5 p-10">
      {tabs.map(function(elem,idx){
        return <button key={idx} className={`${(activetab==elem?'bg-amber-500':'bg-gray-700')} transition px-5 py-2 rounded uppercase cursor-pointer active:scale-95`} onClick={
            ()=>{
                dispatch(setactiveTab(elem))
            }
        }>{elem}</button>
      })}
    </div>
  )
}

export default Tabs
