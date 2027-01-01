// import { useState } from "react";
// import {Button} from '../../components/ui/button';

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"
// import {Card,CardHeader,CardTitle,CardContent} from '../../components/ui/card'
// import { Badge } from "../../components/ui/badge";
// function TaskCard ({task,onEdit,onDelete,isLoading=false}){

//     const STATUS_CONFIG = {
//     'pending': {
//         variant: 'secondary',
//         label: 'Pending',
//         color: 'text-yellow-600'
//     },
//     'in progress': {
//         variant: 'default',
//         label: 'In Progress',
//         color: 'text-blue-600'
//     },
//     'completed': {
//         variant: 'outline',
//         label: 'Completed',
//         color: 'text-green-600'
//     }
// };

// const statusConfig = STATUS_CONFIG[task?.status?.toLowerCase()] ?? {
//     variant: 'secondary',
//     label: task?.status ?? 'Unknown',
//     color: 'text-muted-foreground'
// };

// const [showDeleteDialog, setShowDeleteDialog] = useState(false);
// const [deleteLoading,setDeleteLoading]=useState(false)
//     return(
//     <Card className="w-full transition-shadow hover:shadow-md">
//                 <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                         <CardTitle className="text-lg leading-tight">{task?.title}</CardTitle>

//                         <div className='flex items-center gap-2'>
//                             <Badge variant={statusConfig?.variant} className={'shrink-0'}>
//                                 {statusConfig?.label}
//                             </Badge>

//                             {/* Dprodown */}
//                             <DropdownMenu>
//                                 <DropdownMenuTrigger asChild>
//                                     <Button
//                                         variant="ghost"
//                                         size="sm"
//                                         // disabled={isLoading}
//                                         className="h-8 w-8 p-0"
//                                     >
//                                         <span className="sr-only">Open menu</span>
//                                         <MoreVertical className="h-4 w-4" />
//                                     </Button>
//                                 </DropdownMenuTrigger>

//                                 <DropdownMenuContent align="end">
//                                     <DropdownMenuItem
//                                         onClick={() => onEdit(task)}
//                                     >
//                                         <Edit2 className="mr-2 h-4 w-4" />
//                                         Edit
//                                     </DropdownMenuItem>
//                                     <DropdownMenuItem
//                                         onClick={() => setShowDeleteDialog(true)}
//                                     >
//                                         <Trash className="mr-2 h-4 w-4" />
//                                         Delete
//                                     </DropdownMenuItem>
//                                 </DropdownMenuContent>
//                             </DropdownMenu>

//                         </div>
//                     </div>
//                 </CardHeader>

//                 <CardContent className="space-y-3">
//                     {/* description */}
//                     {
//                         task.description && (
//                             <p className='text-muted-foreground text-sm leading-relaxed'>{task.description}</p>
//                         )
//                     }
//                     {/* due date */}

//                     {

//                         dueDate && (
//                             <div className="flex items-center gap-2">
//                                 <Calendar className="h-4 w-4 text-muted-foreground" />
//                                 <span className="text-sm text-muted-foreground">Due:</span>
//                                 <Badge
//                                     variant={overdue ? "destructive" : "outline"}
//                                     className="text-xs"
//                                 >
//                                     {dueDate}
//                                     {overdue && ' (Overdue)'}
//                                 </Badge>
//                             </div>
//                         )
//                     }

//                     {/* Simple status indicator */}
//                     <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
//                         <span>Created: {formatDate(task.createdAt)}</span>
//                         <span className={statusConfig.color}>
//                             {statusConfig.label}
//                         </span>
//                     </div>

//                 </CardContent>

//             </Card>

//     )
// }
// export default TaskCard

// import { useState } from "react";
// import { Button } from "../../components/ui/button";

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
// } from "../../components/ui/card";

// import { Badge } from "../../components/ui/badge";

// import {
//   MoreVertical,
//   Edit2,
//   Trash,
//   Calendar,
// } from "lucide-react";

// function TaskCard({ task, onEdit, onDelete, isLoading = false }) {

//   const STATUS_CONFIG = {
//     pending: {
//       variant: "secondary",
//       label: "Pending",
//       color: "text-yellow-600",
//     },
//     "in progress": {
//       variant: "default",
//       label: "In Progress",
//       color: "text-blue-600",
//     },
//     completed: {
//       variant: "outline",
//       label: "Completed",
//       color: "text-green-600",
//     },
//   };

// //   const statusConfig = STATUS_CONFIG[task?.status?.toLowerCase()] ?? {
// //     variant: "secondary",
// //     label: task?.status ?? "Unknown",
// //     color: "text-muted-foreground",
// //   };

//  const statusConfig = STATUS_CONFIG[task.status] || STATUS_CONFIG['pending'];

//   const [showDeleteDialog, setShowDeleteDialog] = useState(false);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   const dueDate = task?.dueDate
//     ? new Date(task.dueDate).toLocaleDateString()
//     : null;

//   const overdue = task?.dueDate
//     ? new Date(task.dueDate) < new Date() &&
//       task.status !== "completed"
//     : false;

//   const formatDate = (date) => {
//     if (!date) return "N/A";
//     return new Date(date).toLocaleDateString();
//   };

//   return (
//     <Card className="w-full transition-shadow hover:shadow-md">
//       <CardHeader className="pb-3">
//         <div className="flex items-start justify-between">
//           <CardTitle className="text-lg leading-tight">
//             {task?.title}
//           </CardTitle>

//           <div className="flex items-center gap-2">
//             <Badge variant={statusConfig.variant} className="shrink-0">
//               {statusConfig.label}
//             </Badge>

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                 //   disabled={isLoading}
//                   className="h-8 w-8 p-0"
//                 >
//                   <span className="sr-only">Open menu</span>
//                   <MoreVertical className="h-4 w-4" />
//                 </Button>
//               </DropdownMenuTrigger>

//               <DropdownMenuContent align="end">
//                 <DropdownMenuItem onClick={() => onEdit(task)}>
//                   <Edit2 className="mr-2 h-4 w-4" />
//                   Edit
//                 </DropdownMenuItem>

//                 <DropdownMenuItem
//                   onClick={() => onDelete(task._id)}
//                 >
//                   <Trash className="mr-2 h-4 w-4" />
//                   Delete
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           </div>
//         </div>
//       </CardHeader>

//       <CardContent className="space-y-3">
//         {task.description && (
//           <p className="text-muted-foreground text-sm leading-relaxed">
//             {task.description}
//           </p>
//         )}

//         {dueDate && (
//           <div className="flex items-center gap-2">
//             <Calendar className="h-4 w-4 text-muted-foreground" />
//             <span className="text-sm text-muted-foreground">Due:</span>

//             <Badge
//               variant={overdue ? "destructive" : "outline"}
//               className="text-xs"
//             >
//               {dueDate}
//               {overdue && " (Overdue)"}
//             </Badge>
//           </div>
//         )}

//         <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
//           <span>Created: {formatDate(task.createdAt)}</span>

//           <span className={statusConfig.color}>
//             {statusConfig.label}
//           </span>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// export default TaskCard;

// import { MoreVertical, Edit2, Trash, Calendar, Loader } from "lucide-react";
// import { toast } from "sonner"
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardContent,
// } from "../../components/ui/card";

// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle
// } from "@/components/ui/alert-dialog"

// import api from '../../lib/api/apiClient';

// import { useMutation, useQueryClient } from '@tanstack/react-query';

// import { Badge } from "../../components/ui/badge";
// import { useState } from "react";

// function TaskCard({ task, onEdit, onDelete, isLoading = false }) {
//   const STATUS_CONFIG = {
//     pending: {
//       variant: "secondary",
//       label: "Pending",
//       color: "text-yellow-600",
//     },
//     "in progress": {
//       variant: "default",
//       label: "In Progress",
//       color: "text-blue-600",
//     },
//     completed: {
//       variant: "outline",
//       label: "Completed",
//       color: "text-green-600",
//     },
//   };
 
//   const [showDeleteDialog, setShowDeleteDialog] = useState(false);

//   const queryClient = useQueryClient();

//   const deleteMutation = useMutation({
//         mutationFn: async () => {
//             const response = await api.delete(`/tasks/${task._id}`);
//             return response.data;
//         },
//         onSuccess: () => {
//             queryClient.invalidateQueries(['tasks']);
//             toast.success('Task deleted successfully');
//         },
//         onError: (error) => {
//             toast.error(`Error deleting task: ${error.message}`);
//             console.error("Error deleting task:", error);
//         }
//     })


//   const statusConfig =
//     STATUS_CONFIG[task?.status?.toLowerCase()] || STATUS_CONFIG.pending;

//   const dueDate = task?.dueDate
//     ? new Date(task.dueDate).toLocaleDateString()
//     : null;

//   const overdue = task?.dueDate
//     ? new Date(task.dueDate) < new Date() && task.status !== "completed"
//     : false;

//   const formatDate = (date) => {
//     if (!date) return "N/A";
//     return new Date(date).toLocaleDateString();
//   };


   

//   const handleDeleteConfirm = async () => {
//     try {
//       await deleteMutation.mutateAsync(task._id);
//       setShowDeleteDialog(false);
//     } catch (error) {
//       console.error("Error confirming delete:", error);
//       toast.error(`Error confirming delete: ${error.message}`);
//     }
//   };

//   return (
//     <>
//       <Card className="w-full transition-shadow hover:shadow-md">
//         <CardHeader className="pb-3">
//           <div className="flex items-start justify-between">
//             <CardTitle className="text-lg leading-tight">
//               {task?.title}
//             </CardTitle>

//             <div className="flex items-center gap-2">
//               <Badge variant={statusConfig.variant} className="shrink-0">
//                 {statusConfig?.label}
//               </Badge>

//               <DropdownMenu>
//                 <DropdownMenuTrigger
//                   disabled={isLoading}
//                   className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent"
//                 >
//                   <span className="sr-only">Open menu</span>
//                   <MoreVertical className="h-4 w-4" />
//                 </DropdownMenuTrigger>

//                 <DropdownMenuContent align="end">
//                   <DropdownMenuItem onClick={() => onEdit?.(task)}>
//                     <Edit2 className="mr-2 h-4 w-4" />
//                     Edit
//                   </DropdownMenuItem>

//                   <DropdownMenuItem onClick={() => onDelete?.(task._id)}>
//                     <Trash className="mr-2 h-4 w-4" />
//                     Delete
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </div>
//           </div>
//         </CardHeader>

//         <CardContent className="space-y-3">
//           {task?.description && (
//             <p className="text-muted-foreground text-sm leading-relaxed">
//               {task.description}
//             </p>
//           )}

//           {dueDate && (
//             <div className="flex items-center gap-2">
//               <Calendar className="h-4 w-4 text-muted-foreground" />
//               <span className="text-sm text-muted-foreground">Due:</span>

//               <Badge
//                 variant={overdue ? "destructive" : "outline"}
//                 className="text-xs"
//               >
//                 {dueDate}
//                 {overdue && " (Overdue)"}
//               </Badge>
//             </div>
//           )}

//           <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
//             <span>Created: {formatDate(task?.createdAt)}</span>

//             <span className={statusConfig.color}>{statusConfig.label}</span>
//           </div>
//         </CardContent>
//       </Card>

//       <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//             <AlertDialogDescription>
//               This action cannot be undone. This will permanently delete the
//               task "{task.title}".
//             </AlertDialogDescription>
//           </AlertDialogHeader>

//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//             <AlertDialogAction
//               onClick={handleDeleteConfirm}
//               className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
//             >
//               {deleteMutation.isPending ? (
//                 <span className="flex items-center gap-2">
//                   <Loader size="sm" />
//                   Deleting...
//                 </span>
//               ) : (
//                 "Delete"
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </>
//   );
// }

// export default TaskCard;




import {
  MoreVertical,
  Edit2,
  Trash,
  Calendar,
  LoaderCircle,
} from "lucide-react";

import { toast } from "sonner";
import { useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "../../components/ui/card";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Badge } from "../../components/ui/badge";

import api from '../../lib/apiClient';

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

function TaskCard({ task, onEdit, isLoading = false }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const queryClient = useQueryClient();

  const STATUS_CONFIG = {
    pending: {
      variant: "secondary",
      label: "Pending",
      color: "text-yellow-600",
    },

    "in progress": {
      variant: "default",
      label: "In Progress",
      color: "text-blue-600",
    },

    completed: {
      variant: "outline",
      label: "Completed",
      color: "text-green-600",
    },
  };

  // Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      const response = await api.delete(`/tasks/${task._id}`);
      return response.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tasks"],
      });

      toast.success("Task deleted successfully");
      setShowDeleteDialog(false);
    },

    onError: (error) => {
      toast.error(`Error deleting task: ${error.message}`);
    },
  });

  const statusConfig =
    STATUS_CONFIG[task?.status?.toLowerCase()] ||
    STATUS_CONFIG.pending;

  const dueDate = task?.dueDate
    ? new Date(task.dueDate).toLocaleDateString()
    : null;

  const overdue = task?.dueDate
    ? new Date(task.dueDate) < new Date() &&
      task.status?.toLowerCase() !== "completed"
    : false;

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString();
  };

  // Confirm Delete
  const handleDeleteConfirm = () => {
    deleteMutation.mutate();
  };

  return (
    <>
      <Card className="w-full transition-shadow hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg leading-tight">
              {task?.title}
            </CardTitle>

            <div className="flex items-center gap-2">
              <Badge variant={statusConfig.variant} className="shrink-0">
                {statusConfig.label}
              </Badge>

              <DropdownMenu>
                <DropdownMenuTrigger
                  disabled={isLoading || deleteMutation.isPending}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-accent"
                >
                  <span className="sr-only">Open menu</span>
                  <MoreVertical className="h-4 w-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit?.(task)}>
                    <Edit2 className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => setShowDeleteDialog(true)}
                    className="text-red-600"
                  >
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          {task?.description && (
            <p className="text-muted-foreground text-sm leading-relaxed">
              {task.description}
            </p>
          )}

          {dueDate && (
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />

              <span className="text-sm text-muted-foreground">
                Due:
              </span>

              <Badge
                variant={overdue ? "destructive" : "outline"}
                className="text-xs"
              >
                {dueDate}
                {overdue && " (Overdue)"}
              </Badge>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
            <span>
              Created: {formatDate(task?.createdAt)}
            </span>

            <span className={statusConfig.color}>
              {statusConfig.label}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={showDeleteDialog}
        onOpenChange={(open) => {
          if (!deleteMutation.isPending) {
            setShowDeleteDialog(open);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Are you sure?
            </AlertDialogTitle>

            <AlertDialogDescription>
              This action cannot be undone. This will permanently
              delete the task "{task?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDeleteConfirm();
              }}
              disabled={deleteMutation.isPending}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {deleteMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Deleting...
                </span>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default TaskCard;


