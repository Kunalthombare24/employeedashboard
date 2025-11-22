import React from 'react'

const AcceptTask = ({data}) => {
    // console.log(data.description)
    return (
        <div className='flex-shrink-0 h-full w-[300px] p-4 bg-orange-400 rounded-xl'>
            <div className='flex justify-between it ems-center'>
                <h3 className='bg-red-600 px-3 py-1 text-sm rounded-sm' >{data.category}</h3>
                <h4>{data.date}</h4>
            </div>
            <h2 className='text-xl font-semibold mt-4'>{data.title}</h2>
            <p className='text-sm mt-2'>
                 {data.description}
            </p>
            <div className='flex justify-between mt-4'>
                <button className='bg-green-500 py-1 px-2 text-sm rounded-sm' >Mark as Completed</button>
                <button className='bg-red-500 py-1 px-2 text-sm rounded-sm' >Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask