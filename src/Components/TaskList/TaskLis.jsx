import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskLis = ({ data }) => {
    //  console.log(data)
    return (
        <div id='tasklist' className='h-[55%] w-full mt-10 py-4 flex items-center justify-start gap-4 flex-no-wrap overflow-x-auto'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} />
                }
            })}
            {/* <AcceptTask />
            <NewTask />
            <CompleteTask />
            <FailedTask /> */}
        </div>
    )
}

export default TaskLis

// start from here