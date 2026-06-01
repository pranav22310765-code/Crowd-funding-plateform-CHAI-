import React from 'react'

const Username = ({params}) => {
  return (
    <div className="text-xl font-bold">
      {params.username}
    </div>
  )
}

export default Username
