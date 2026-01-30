import React from 'react'

const Card = ({children, bg = "bg-gray-300"}) => {
  return (
    <div className={`${bg} rounded py-1.5 px-3 flex flex-col gap-y-2`}>{children}</div>
  )
}

export default Card