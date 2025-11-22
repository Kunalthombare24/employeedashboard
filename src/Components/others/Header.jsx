import React, { useState } from 'react'

const Header = (props) => {

  // const [userName, setUserName] = useState("")

  // if(!data){
  //   setUserName("Admin")
  // }else{
  //   setUserName(data.firstName)
  // }
  // console.log(data.taskCounts.newTask)

const logoutUser = () => {
  localStorage.setItem("loggedInUser", "")
  //window.location.reload()
  props.changeUser("")
}

  return (
        <div className='flex items-end justify-between text-white' >
            <h1 className='text-2xl font-medium' >Hello <br/> <span className='text-3xl font-semibold'>UserName👋</span></h1>
            <button onClick={logoutUser} className='bg-red-500 px-4 py-2 rounded-sm font-medium'>Log Out</button>
        </div>
  )
}

export default Header