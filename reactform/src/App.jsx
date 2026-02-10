import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="h-screen bg-gray-200 flex items-center justify-center">
        <div className="p-8 h-165 w-120 bg-white rounded-2xl">
          
          <h1 className="mt-6 text-center font-extrabold text-2xl">
            Temple Registration
          </h1>

          <h3 className="mt-3 text-sm font-light text-center">
            Submit your temple's details for community verification
          </h3>

          <h4 className="mt-3 text-orange-500 font-bold text-sm">
            1 GENERAL INFORMATION
          </h4>

          {/* Temple Name */}
          <div className="flex flex-col">
            <label className="mt-5">Temple Full Name</label>
            <input
              placeholder="Shri Digambar Jain Temple.."
              className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12"
            />
          </div>

          {/* Country & State */}
          <div className="flex gap-8">
            <div className="flex flex-col">
              <label className="mt-5">Country</label>
              <input
                placeholder="India"
                className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12"
              />
            </div>

            <div className="flex flex-col">
              <label className="mt-5">State</label>
              <input
                placeholder="e.g. Maharashtra"
                className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12"
              />
            </div>
          </div>

{/* City, Locality & Pincode */}
<div className="flex gap-6">
  <div className="flex flex-col flex-1">
    <label className="mt-5">City</label>
    <input
      placeholder="e.g. Mumbai"
      className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12 w-full"
    />
  </div>

  <div className="flex flex-col flex-1">
    <label className="mt-5">Locality</label>
    <input
      placeholder="Area name"
      className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12 w-full"
    />
  </div>

  <div className="flex flex-col flex-1">
    <label className="mt-5">Pincode</label>
    <input
      placeholder="6 digits"
      className="border border-gray-300 bg-gray-100 rounded-2xl pl-2 h-12 w-full"
    />
  </div>
</div>


          <div className="flex ">
            <div className="flex flex-col">
              <label className="mt-5">Photos(0)</label>
              <input
                placeholder="Add"
                className="border border-gray-300 border-dashed-2 bg-gray-100 rounded-2xl pl-5 h-20 w-20"
              />
            </div>

          </div>

        <button className='w-full mt-5 h-12 text-white font-bold bg-amber-600 rounded-2xl text-center'>Submit Registration Request</button>
        </div>
      </div>
    </>
  )
}

export default App
