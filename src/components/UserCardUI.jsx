import React from 'react'

const UserCardUI = ({name,email}) => {
  return (
    <div>
        <h2>{name}</h2>
        <p>{email}</p>
    </div>
  )
}

export default UserCardUI