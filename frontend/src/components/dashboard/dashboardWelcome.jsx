// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardContent
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";

// function DashboardWelcome() {

  
//   return (
//     <Card className="border-0 shadow-sm">
//       <CardHeader className="pb-4">
//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//           <div className="space-y-2 flex flex-col items-start">
//             <CardTitle className="text-2xl">Welcome back!</CardTitle>
//             <CardDescription className="text-base">
//               Here's what's happening with your tasks today.
//             </CardDescription>
//           </div>
//           {/* TODO: CREATE NEW TODO */}
//           <Button>
//             Create new Task
//           </Button>
//         </div>
//       </CardHeader>

//       <CardContent>

//       </CardContent>
//     </Card>
//   );
// }

// export default DashboardWelcome;


import { Card, CardHeader, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ClipboardList } from "lucide-react";

function DashboardWelcome({ onCreateTask }) {
  return (
    <div className="p-6 space-y-6">

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            <div className="space-y-2">
              <CardTitle className="text-2xl">
                Welcome to Your Dashboard
              </CardTitle>

              <CardDescription>
                Manage your tasks and stay organized.
              </CardDescription>
            </div>

            <Button onClick={onCreateTask}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Task
            </Button>

          </div>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-3 text-muted-foreground">
            <ClipboardList className="h-5 w-5" />

            <p className="text-sm">
              Create and manage your daily tasks easily.
            </p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}

export default DashboardWelcome;
