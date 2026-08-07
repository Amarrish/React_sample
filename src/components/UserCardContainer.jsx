import React from 'react'
import UserCardUI from './UserCardUI'

const UserCardContainer = () => {
    const user={
        name:"Asha",
        email:'asha@gmail.com'
    }
  return (
    <div>
        <UserCardUI name={user.name} email={user.email}/>
    </div>
  )
}

export default UserCardContainer