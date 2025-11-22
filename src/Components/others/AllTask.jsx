import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {

    const [userData, setUserData] = useContext(AuthContext)
    //console.log(authData.employees)
    return (
        <div className='bg-[#2c2c2c] p-5 mt-5 rounded h-60 text-white text-center'>
            <div className='bg-red-400 py-2 px-4 flex justify-between rounded mb-2'>
                <h2 className='text-lg font-medium w-1/5' >Employee Name</h2>
                <h3 className='text-lg font-medium w-/5'>New Task</h3>
                <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
                <h5 className='text-lg font-medium w-1/5'>Completed</h5>
                <h5 className='text-lg font-medium w-1/5'>Faild</h5>
            </div>

            <div className='h-[80%] overflow-auto text-center'>
                {userData.map(function(elem, idx){
                    //console.log(elem.taskCounts)
                return <div key={idx} className='border-2 border-emerald-400 py-2 px-4 flex justify-between rounded mb-2'>
                <h2 className='text-lg font-medium w-1/5 text-white' >{elem.firstName}</h2>
                <h3 className='text-lg font-medium w-/5 text-blue-600'>{elem.taskCounts.newTask}</h3>
                <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
                <h5 className='text-lg font-medium w-1/5 text-white'>{elem.taskCounts.completed}</h5>
                <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
            </div>
            })}
            </div>
        </div>
    )
}

export default AllTask

//start from here