import React, { useContext, useEffect, useState } from 'react'
import Login from './Components/Auth/Login'
import EmployeeDashbord from './Components/Dashbord/EmployeeDashbord'
import AdminDashbord from './Components/Dashbord/AdminDashbord'
import { getLocalStorage, setLocalStorage } from './Utils/LocalStorage'
import { AuthContext } from './Context/AuthProvider'

const App = () => {

  // useEffect(() => {
  //   setLocalStorage()
  //   getLocalStorage()
  // },)

  const [user, setUser] = useState(null)
  const [loggedInUser, setloggedInUser] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser")
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setloggedInUser(userData.data)
      //start from here
    }
  }, [])

  // useEffect(() => {
  //  if(authData){
  //   const loggedInUser = localStorage.getItem("loggedInUser")
  //   if(loggedInUser){
  //     setUser(loggedInUser.role)
  //   }`
  //  }
  // }, [authData])


  const handleLogin = (email, password) => {
    if (email == "admin@gmail.com" && password == "123") {
      setUser("admin")
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser("employee")
        setloggedInUser(employee)
        localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data:employee }))
      }
    } else {
      alert("invalid Credential");
    }
  }


  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ""}
      {user == "admin" ? <AdminDashbord changeUser={setUser} /> : (user == "employee" ? <EmployeeDashbord changeUser={setUser} data={loggedInUser}/> : null)}
    </>
  )
}

export default App