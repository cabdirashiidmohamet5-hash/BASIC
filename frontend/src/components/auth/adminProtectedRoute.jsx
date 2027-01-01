// import AdminDashboard from "../../pages/admin/AdminDashboard";
import { useQuery } from "@tanstack/react-query";
import useAuthStore from "../../../lib/store/authStore";
import api from "../../../lib/apiClient";
import { Navigate, useLocation } from "react-router";
import { Loader } from "lucide-react";
import { useEffect } from "react";
function adminProtectedRoute({ children }) {
   
  const location = useLocation();
  const { user, token, clearAuth, setAuth } = useAuthStore();

  const { data, isLoading, isError, isSuccess,error } = useQuery({
    queryKey: ["currentUser"],

    queryFn: async () => {
      const response = await api.get("/auth/profile", {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    },

    retry: 1,
  });

  useEffect(() => {
    if (error) {
      clearAuth();
    }
  }, [isError, error,clearAuth]);

  useEffect(() => {
    if (isSuccess && data) {
      setAuth(data, token);
    }
  }, 
  [isSuccess, data, token, setAuth]
);

  // if (!token) {
  //   return <Navigate to="/Login" replace />;
  // }

    if (isLoading) {
        return (
            <div className='flex h-screen items-center justify-center'>
                <Loader className='animate-spin' />
            </div>
        )
    }


  if (isError) {
    return <Navigate to="/Login" state={{ from: location }} replace />;
  }

  console.log("user",user)


  if(!user){
  return <Navigate to='/Login' state={{from:location}} replace />
}
  // if (isSuccess) {
  //   return children;
  // }

  return children;
}

export default adminProtectedRoute;