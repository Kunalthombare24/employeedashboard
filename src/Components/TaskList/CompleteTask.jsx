import React from 'react'

const CompleteTask = ({data}) => {
    return (
        <div className='flex-shrink-0 h-full w-[300px] p-4 bg-yellow-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 text-sm rounded-sm' >{data.category}</h3>
                <h4>{data.date}</h4>
            </div>
            <h2 className='text-xl font-semibold mt-4'>{data.title}</h2>
            <p className='text-sm mt-2'>
                {data.description}
            </p>
            <div className='mt-4'>
                <button className='py-1 px-2 bg-green-500 text-sm rounded-sm'>Completed</button>
            </div>
        </div>
    )
}

export default CompleteTask