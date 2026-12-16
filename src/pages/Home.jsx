import React from 'react'

const Home = () => {
  return (
    <div className="p-8 flex gap-8 items-center">
      <img src="/images/me.jpg" className="w-40 h-40 rounded-full" />
      <div>
        <h1 className="text-5xl font-bold">Your Name</h1>
        <p className="text-xl text-gray-600 mt-2">One sentence about you.</p>
      </div>
    </div>
  )
}

export default Home 
    