// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogDescription,
// // } from "@/components/ui/Dialog";
// // import {label} from "@/components/ui/label";
// // import {input} from "@/components/ui/input";


// // function taskForm({ open = true, onopenChange }) {
// //   return (
// //     <Dialog open={open} onOpenChange={onopenChange}>
// //       <DialogContent className="sm:max-w[500px]">
// //         <DialogHeader>
// //           <DialogTitle className="text-lg font-semibold">
// //             Create new Task
// //           </DialogTitle>
// //           <DialogDescription className="text-sm text-muted-foreground">
// //             fill out the form below to create a new task.
// //           </DialogDescription>
// //         </DialogHeader>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // }

// // export default taskForm;
// import { Button } from '@/components/ui/button'
// import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { Textarea } from '@/components/ui/textarea'
// import { useState } from 'react'

// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from "@/components/ui/select"
// import { useMutation, useQueryClient } from '@tanstack/react-query'
// import { Loader } from 'lucide-react'
// import { toast } from 'sonner'
// import api from "../../lib/apiClient";
// // import { toast } from "sonner";
// import { extractErrorMessages } from '../../util/errorUtils'

// const TASK_STATUSES = [
//     { value: 'pending', label: 'Pending' },
//     { value: 'in progress', label: 'In Progress' },
//     { value: 'completed', label: 'Completed' }
// ];


// const TaskForm = (props) => {
//     const { task, open = true } = props;

//     // Remount the form when the task or dialog state changes so state is initialized
//     // from props without synchronously updating state inside an effect.
//     return <TaskFormInner key={`${task?._id || 'new'}-${open}`} {...props} />;
// };


// const TaskFormInner = ({ task, open = true, onOpenChange }) => {


//     // State for form values
//     const [formValues, setFormValues] = useState(() => ({
//         title: task?.title || '',
//         description: task?.description || '',
//         status: task?.status || 'pending',
//         dueDate: task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
//     }))
//     const [validationError, setValidationError] = useState(null)


//     const handleInputChange = (e) => {
//         const { name, value } = e.target
//         setFormValues({
//             ...formValues,
//             [name]: value
//         })
//     }


//     const handleStatusChange = (value) => {

//         setFormValues({
//             ...formValues,
//             status: value
//         })

//     }


//     const handleCancel = () => {
//         onOpenChange?.(false)
//     }

//     const queryClient = useQueryClient()


//     // create task mutation

//     const createTaskMutation = useMutation({
//         mutationFn: async (taskData) => {
//             const response = await api.post('/tasks', taskData);
//             return response.data;
//         },
//         onSuccess: (data) => {
//             console.log("Task created successfully:", data);
//             toast.success('Task created successfully', { description: 'Your task has been created.' });
//             queryClient.invalidateQueries(['tasks']);
//             onOpenChange?.(false);
//             setFormValues({
//                 title: '',
//                 description: '',
//                 status: 'pending',
//                 dueDate: ''
//             });
//         },
//         onError: (error) => {
//             console.error("Error creating task:", error);
//             toast.error(`Error creating task: ${extractErrorMessages(error)}`, { description: 'Please try again.' });
//             setValidationError(extractErrorMessages(error));
//         }
//     })

//     const updateTaskMutation = useMutation({
//         mutationFn: async (taskData) => {
//             const response = await api.put(`/tasks/${task._id}`, taskData);
//             return response.data;
//         },
//         onSuccess: (data) => {

//             toast.success('Task updated successfully', { description: 'Your task has been updated.' });
//             queryClient.invalidateQueries(['tasks']);
//             onOpenChange?.(false);
//             setFormValues({
//                 title: '',
//                 description: '',
//                 status: 'pending',
//                 dueDate: ''
//             });
//             console.log("Task updated successfully:", data);
//         }
//         ,
//         onError: (error) => {
//             console.error("Error updating task:", error);
//             toast.error(`Error updating task: ${extractErrorMessages(error)}`, { description: 'Please try again.' });
//             setValidationError(extractErrorMessages(error));
//         }
//     })

//     const handleSubmit = (e) => {
//         e.preventDefault();

//         if (!formValues.title) {
//             setValidationError('Title is required');
//             return;
//         }

//         const taskData = {
//             title: formValues.title.trim(),
//             description: formValues.description.trim() || '',
//             status: formValues.status,
//             dueDate: formValues.dueDate ? new Date(formValues.dueDate).toISOString() : null
//         }
//         if (task) {
//             updateTaskMutation.mutate(taskData);
//         } else {
//             createTaskMutation.mutate(taskData);
//         }

//     }


//     // Get display error from validation or mutation errors
//     const displayError = validationError ||
//         extractErrorMessages(createTaskMutation.error);

//     const isLoading = createTaskMutation.isPending || updateTaskMutation.isPending;

//     return (
//         <Dialog open={open} onOpenChange={onOpenChange}>
//             <DialogContent className="sm:max-w-125">
//                 <DialogHeader>
//                     <DialogTitle className="text-lg font-semibold">
//                         Create New Task
//                     </DialogTitle>
//                     <DialogDescription className="text-sm text-muted-foreground">
//                         Fill in the details below to create a new task.
//                     </DialogDescription>
//                 </DialogHeader>

//                 {/* inputs */}

//                 <form onSubmit={handleSubmit} className="space-y-6">

//                     {displayError && (
//                         <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
//                             {displayError}
//                         </div>
//                     )}

//                     <div className="space-y-2">
//                         <Label htmlFor="title">Title *</Label>
//                         <Input
//                             id="title"
//                             name="title"
//                             type="text"
//                             value={formValues.title}
//                             onChange={handleInputChange}
//                             placeholder="Enter task title"
//                             required
//                         />
//                     </div>

//                     <div className="space-y-2">
//                         <Label htmlFor="title">Description</Label>
//                         <Textarea
//                             id="description"
//                             name="description"
//                             type="text"
//                             value={formValues.description}
//                             onChange={handleInputChange}
//                             placeholder="Enter task description"
//                             required
//                         />
//                     </div>
//                     <div className="space-y-2">
//                         <Select
//                             value={formValues.status}
//                             onValueChange={handleStatusChange}
//                         >
//                             <SelectTrigger className="w-full">
//                                 <SelectValue placeholder="Theme" />
//                             </SelectTrigger>
//                             <SelectContent>
//                                 {TASK_STATUSES.map((status) => (
//                                     <SelectItem key={status.value} value={status.value}>
//                                         {status.label}
//                                     </SelectItem>
//                                 ))}
//                             </SelectContent>
//                         </Select>
//                     </div>


//                     <div className="space-y-2">
//                         <Label htmlFor="dueDate">Due Date</Label>
//                         <Input
//                             id="dueDate"
//                             name="dueDate"
//                             type="date"
//                             value={formValues.dueDate}
//                             onChange={handleInputChange}
//                         />
//                     </div>

//                     <DialogFooter className="flex justify-end space-x-2">

//                         <Button type="button" variant="outline" onClick={handleCancel}>
//                             Cancel
//                         </Button>


//                         <Button type="submit" disabled={isLoading}>
//                             {isLoading ? (
//                                 <span className="flex items-center gap-2">
//                                     <Loader size="sm" />
//                                     {task ? 'Updating...' : 'Creating...'}
//                                 </span>
//                             ) : (
//                                 task ? 'Update Task' : 'Create Task'
//                             )}
//                         </Button>

//                     </DialogFooter>

//                 </form>
//             </DialogContent>
//         </Dialog>
//     )
// }

// export default TaskForm

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { toast } from "sonner";

import api from "../../lib/apiClient";
import { extractErrorMessages } from "../../util/errorUtils";
// import useAuthStore from "../../lib/store/authStore";

const TASK_STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "in progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

const TaskForm = (props) => {
  const { task, open = true } = props;

  return (
    <TaskFormInner
      key={`${task?._id || "new"}-${open}`}
      {...props}
    />
  );
};

const TaskFormInner = ({ task, open = true, onOpenChange }) => {
  // const { token } = useAuthStore();

  const [formValues, setFormValues] = useState(() => ({
    title: task?.title || "",
    description: task?.description || "",
    status: task?.status || "pending",
    dueDate: task?.dueDate
      ? new Date(task.dueDate).toISOString().split("T")[0]
      : "",
  }));

  const [validationError, setValidationError] = useState(null);

  const queryClient = useQueryClient();

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormValues({
      ...formValues,
      [name]: value,
    });
  };

  const handleStatusChange = (value) => {
    setFormValues({
      ...formValues,
      status: value,
    });
  };

  const handleCancel = () => {
    onOpenChange?.(false);
  };

  // Create Task
  const createTaskMutation = useMutation({
    mutationFn: async (taskData) => {
      const response = await api.post("/tasks", taskData);
      return response.data;
    },

    onSuccess: (data) => {
      console.log("Task created successfully:", data);

      toast.success("Task created successfully", {
        description: "Your task has been created.",
      });

      queryClient.invalidateQueries({ queryKey: ["tasks"] });

      onOpenChange?.(false);

      setFormValues({
        title: "",
        description: "",
        status: "pending",
        dueDate: "",
      });

      setValidationError(null);
    },

    onError: (error) => {
      console.error("Error creating task:", error);

      const message = extractErrorMessages(error);

      toast.error(`Error creating task: ${message}`, {
        description: "Please try again.",
      });

      setValidationError(message);
    },
  });

  // Update Task
  const updateTaskMutation = useMutation({
    mutationFn: async (taskData) => {
      const response = await api.put(`/tasks/${task._id}`, taskData);
      return response.data;
    },

    onSuccess: (data) => {
      toast.success("Task updated successfully", {
        description: "Your task has been updated.",
      });

      queryClient.invalidateQueries({ queryKey: ["tasks"] });

      onOpenChange?.(false);

      setFormValues({
        title: "",
        description: "",
        status: "pending",
        dueDate: "",
      });

      setValidationError(null);

      console.log("Task updated successfully:", data);
    },

    onError: (error) => {
      console.error("Error updating task:", error);

      const message = extractErrorMessages(error);

      toast.error(`Error updating task: ${message}`, {
        description: "Please try again.",
      });

      setValidationError(message);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formValues.title.trim()) {
      setValidationError("Title is required");
      return;
    }

    const taskData = {
      title: formValues.title.trim(),
      description: formValues.description.trim() || "",
      status: formValues.status,
      dueDate: formValues.dueDate
        ? new Date(formValues.dueDate).toISOString()
        : null,
    };

    setValidationError(null);

    if (task) {
      updateTaskMutation.mutate(taskData);
    } else {
      createTaskMutation.mutate(taskData);
    }
  };

  const displayError =
    validationError ||
    extractErrorMessages(createTaskMutation.error) ||
    extractErrorMessages(updateTaskMutation.error);

  const isLoading =
    createTaskMutation.isPending || updateTaskMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-125">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            {task ? "Update Task" : "Create New Task"}
          </DialogTitle>

          <DialogDescription className="text-sm text-muted-foreground">
            Fill in the details below to {task ? "update" : "create"} your task.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {displayError && (
            <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-md">
              {displayError}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>

            <Input
              id="title"
              name="title"
              type="text"
              value={formValues.title}
              onChange={handleInputChange}
              placeholder="Enter task title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>

            <Textarea
              id="description"
              name="description"
              value={formValues.description}
              onChange={handleInputChange}
              placeholder="Enter task description"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>

            <Select
              value={formValues.status}
              onValueChange={handleStatusChange}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>

              <SelectContent>
                {TASK_STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate">Due Date</Label>

            <Input
              id="dueDate"
              name="dueDate"
              type="date"
              value={formValues.dueDate}
              onChange={handleInputChange}
            />
          </div>

          <DialogFooter className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader className="h-4 w-4 animate-spin" />
                  {task ? "Updating..." : "Creating..."}
                </span>
              ) : task ? (
                "Update Task"
              ) : (
                "Create Task"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;