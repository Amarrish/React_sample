import React from 'react'

const Buttons = ({label,variant}) => {
  return (
    <div>
        <button className={`btn-${variant}`}>{label}</button>
    </div>
  )
}

export default Buttons