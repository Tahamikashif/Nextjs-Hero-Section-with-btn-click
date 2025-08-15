import React from 'react'

const Page = () => {
  return (
    <div>
       <div className="carousel w-full">
  <div id="item1" className="carousel-item w-full">
    <img
      src="https://img.lazcdn.com/us/domino/2791dc50-40be-4d9c-a049-2523b340c649_PK-1976-688.jpg_2200x2200q80.jpg"
      className="w-full" />
  </div>
  <div id="item2" className="carousel-item w-full">
    <img
      src="https://img.lazcdn.com/us/domino/0c085a2d-6195-4f1d-828d-da290e42dd7b_PK-1976-688.jpg_2200x2200q80.jpg"
      className="w-full" />
  </div>
  <div id="item3" className="carousel-item w-full">
    <img
      src="https://img.lazcdn.com/us/domino/fd24736e-998a-4152-b722-b5aa0f738ef2_PK-1976-688.jpg_2200x2200q80.jpg"
      className="w-full" />
  </div>
  <div id="item4" className="carousel-item w-full">
    <img
      src="https://img.lazcdn.com/us/domino/dd7dc2a5-6db0-4e9d-8234-4f6128b8f914_PK-1976-688.jpg_2200x2200q80.jpg"
      className="w-full" />
  </div>
</div>
<div className="flex w-full justify-center gap-2 py-2">
  <a href="#item1" className="btn btn-xs">1</a>
  <a href="#item2" className="btn btn-xs">2</a>
  <a href="#item3" className="btn btn-xs">3</a>
  <a href="#item4" className="btn btn-xs">4</a>
</div>
    
    </div>
  )
}

export default Page
