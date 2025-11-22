import React from 'react'
import Header from '../others/Header'
import TaskListnuber from '../others/TaskListnuber'
import TaskLis from '../TaskList/TaskLis'

const EmployeeDashbord = (props) => {
  // console.log(data)
  return (
    <div className='p-10 bg-[#3c3c3c] h-screen'>
        <Header changeUser={props.changeUser} data={props.data} />
        <TaskListnuber data={props.data} />
        <TaskLis data={props.data} /> 
    </div>
  )
}

export default EmployeeDashbord