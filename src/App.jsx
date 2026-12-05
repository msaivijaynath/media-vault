// import React from 'react'
import { fetchphotos,fetchvideos } from "./api/MediaApi"

const App = () => {
  return (
    <div className="h-screen w-full bg-gray-950 text-white">
      <button className="bg-green-600 text-gray-950 px-6 py-3 rounded " onClick={async ()=>{
        const data = await fetchphotos('cat')

        console.log(data.results)
      }}>Get photos</button>
      <button className="bg-green-600 text-gray-950 px-6 py-3 rounded " onClick={async ()=>{
        const data = await fetchvideos('cat')

        console.log(data)
      }}>Get videos</button>
    </div>
  )
}

export default App
