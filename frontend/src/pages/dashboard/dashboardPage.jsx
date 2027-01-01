// import { useState } from "react";
// import TaskList from "../../components/task/taskList";
// import TaskForm from "../../components/task/taskForm";
// import DashboardHeader from "../../components/dashboard/dashboardHeader";
// import DashboardWelcome from "../../components/dashboard/dashboardWelcome";
// import api from "../../lib/apiClient";
// import { Loader } from "lucide-react";
// import { useQuery } from "@tanstack/react-query";

// function DashboardPage() {
//   const [showCreateForm, setShowCreateForm] = useState(false);
//   const [editingTask, setEditingTask] = useState(null);

//   function handleFormClose(isOpen) {
//     setShowCreateForm(isOpen);

//     if (!isOpen) {
//       setEditingTask(null);
//     }
//   }

//   function handleCreateTaskClick() {
// setShowCreateForm(true);
//   }


//   const  tasksQuery=useQuery({
//     queryKey:['tasks'],
//     queryFn:async()=>{
//       const response=await api.get('/tasks');
//       return response.data;
//     }
//   })

//   if(tasksQuery.isLoading){
//     return(
//       <div className="flex h-screen items-center justify-center">
//         <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-background">
//       <DashboardHeader />

//       <main>
//         <DashboardWelcome
//           onCreateTask={() => setShowCreateForm(true)}
//         />
//       </main>

// <TaskList tasks={[]} />


//       <TaskForm
//         open={showCreateForm || !!editingTask}
//         task={editingTask}
//         onOpenChange={handleFormClose}
//       />
//     </div>
//   );
// }

// export default DashboardPage;

// import { useQuery } from '@tanstack/react-query'
// import { Loader } from 'lucide-react'
// import { useState } from 'react'
// import DashboardHeader from '../../components/dashboard/DashboardHeader'
// import DashboardWelcome from '../../components/dashboard/DashboardWelcome'
// import TaskForm from '../../components/task/taskForm'
// import TaskList from '../../components/task/taskList'
// import api from '../../lib/api/apiClient'

// const DashboardPage = () => {

//     const [showCreateForm, setShowCreateForm] = useState(false)
//     const [editingTask, setEditingTask] = useState(null)


//     const handleFormClose = () => {
//         setShowCreateForm(false)
//         setEditingTask(null)
//     }

//     const handleCreateTaskClick = () => {
//         setShowCreateForm(true)
//     }


//     const tasksQuery = useQuery({
//         queryKey: ['tasks'],
//         queryFn: async () => {
//             const response = await api.get('/tasks');
//             return response.data;
//         },
//         retry: 1,
//     })



//     const handleEditTask = (task) => {
//         setEditingTask(task)
//         setShowCreateForm(true)
//     }



//     // const handleStatusChange = async (taskId, statusData) => {
//     //     // TODO : MUTATION TO UPDATE TASK STATUS
//     //     // This function will be called when the status of a task is changed
//     // }

//     if (tasksQuery.isLoading) {
//         return (
//             <div className='flex h-screen items-center justify-center'>
//                 <Loader className='animate-spin' />
//             </div>
//         )
//     }

//     if (tasksQuery.isError) {
//         return (
//             <div className='flex h-screen items-center justify-center'>
//                 <p className='text-red-500'>Error loading tasks: {tasksQuery.error.message}</p>
//             </div>
//         )
//     }

//     return (
//         <div className='min-h-screen bg-background'>

//             {/* header */}

//             <DashboardHeader />

//             {/* Main content */}
//             <main className='max-w-7xl mx-auto  px-4 py-8 space-y-6'>

//                 {/* Welcome Section */}
//                 <DashboardWelcome
//                     showCreateForm={showCreateForm}
//                     onCreateTask={handleCreateTaskClick}
//                 />
//                 {/* Tasks Section */}
//                 <div>
//                     <TaskList
//                         tasks={tasksQuery.data || []}
//                         isLoading={tasksQuery.isLoading}
//                         onEdit={handleEditTask}
                       
//                         // onStatusChange={handleStatusChange}
//                     />
//                 </div>
//             </main>

//             {/* Task Dialog Form */}

//             <TaskForm
//                 task={editingTask}
//                 open={showCreateForm || !!editingTask}
//                 onOpenChange={handleFormClose}
//             />

//         </div>
//     )
// }

// export default DashboardPage


import { useQuery } from '@tanstack/react-query'
import { Loader } from 'lucide-react'
import { useState } from 'react'
import DashboardHeader from '../../components/dashboard/dashboardHeader'
import DashboardWelcome from '../../components/dashboard/DashboardWelcome'
import TaskForm from '../../components/task/taskForm'
import TaskList from '../../components/task/taskList'
import api from '../../lib/apiClient'

const DashboardPage = () => {
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [editingTask, setEditingTask] = useState(null)

    const handleFormClose = () => {
        setShowCreateForm(false)
        setEditingTask(null)
    }

    const handleCreateTaskClick = () => {
        setEditingTask(null)
        setShowCreateForm(true)
    }

    const handleEditTask = (task) => {
        setEditingTask(task)
        setShowCreateForm(true)
    }

    const handleDeleteTask = async (taskId) => {
// TODO : MUTATION TO UPDATE TASK STATUS
//     //     // This function will be called when the status of a task is changed
    }

    const handleStatusChange = async (taskId, statusData) => {
        // TODO : MUTATION TO UPDATE TASK STATUS
        // This function will be called when the status of a task is changed
    }


    const tasksQuery = useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            const response = await api.get('/tasks')
            return response.data
        },
        retry: 1,
    })

    if (tasksQuery.isLoading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader className="animate-spin" />
            </div>
        )
    }

    if (tasksQuery.isError) {
        return (
            <div className="flex h-screen items-center justify-center">
                <p className="text-red-500">
                    Error loading tasks: {tasksQuery.error.message}
                </p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">

            <DashboardHeader />

            <main className="max-w-7xl mx-auto px-4 py-8 space-y-6">

                <DashboardWelcome
                    showCreateForm={showCreateForm}
                    onCreateTask={handleCreateTaskClick}
                />

                <div>
                    <TaskList
                        tasks={tasksQuery.data || []}
                        isLoading={tasksQuery.isLoading}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onStatusChange={handleStatusChange}
                    />
                </div>

            </main>

            <TaskForm
                task={editingTask}
                open={showCreateForm}
                onOpenChange={handleFormClose}
            />

        </div>
    )
}

export default DashboardPage
