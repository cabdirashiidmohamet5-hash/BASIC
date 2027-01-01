// import { useQuery } from "@tanstack/react-query";
// import useAuthStore from "../../../lib/store/authStore";
// import api from "../../../lib/apiClient";
// import { useEffect } from "react";



// import { Navigate } from "react-router";
// import { useLocation } from "react-router";
// import { Loader } from "lucide-react";



// function ProtectedRoute({ children }) {
//   const location=useLocation();
//   const { user, setAuth, clearAuth, token } = useAuthStore();

//   const { data, error, isLoading, isError, isSuccess } = useQuery({
//     queryKey: ["currentUser"],
//     queryFn: async () => {
//       const response = await api.get("/auth/profile", {
//         headers: {
//           authorization: `Bearer ${token}`,
//         },
//       });

//       return response.data;
//     },
//     retry: 1,
//   });

//   // ERROR CASE
//   useEffect(() => {
//     if (isError) {
//       clearAuth();
//     }
//   }, [isError, error, clearAuth]);

//   // SUCESS CASE

//   useEffect(() => {
//     if(isSuccess && data){
//       setAuth(data,token);
//     }


//   }, [isSuccess,data,setAuth,token]);

//   // console.log("token", token);
// if(isError){
//   return <Navigate to='/Login' state={{from:location}} replace />
// }
// if(isLoading){
//   return <Loader className="animate-spin" />
// }
// if(!user){
//   return <Navigate to='/Login' state={{from:location}} replace />
// }
//   return children;
// }

// export default ProtectedRoute;

// import { useQuery } from '@tanstack/react-query'
// import { Loader } from 'lucide-react'
// import { useLocation } from 'react-router'
// import { Navigate } from 'react-router'
// import api from '../../lib/apiClient'
// import useAuthStore from '../../lib/store/authStore'
// import { useEffect } from 'react'

// function ProtectedRoute({ children }) {
//   const location = useLocation();
//   const { user, token, clearAuth, setAuth } = useAuthStore();

//   const { data, isLoading, isError, isSuccess,error } = useQuery({
//     queryKey: ["currentUser"],

//     queryFn: async () => {
//       const response = await api.get("/auth/profile", {
//         headers: {
//           authorization: `Bearer ${token}`,
//         },
//       });

//       return response.data;
//     },

//     retry: 1,
//   });

//   useEffect(() => {
//     if (error) {
//       clearAuth();
//     }
//   }, [isError, error,clearAuth]);

//   useEffect(() => {
//     if (isSuccess && data) {
//       setAuth(data, token);
//     }
//   }, [isSuccess, data, token, setAuth]);

//   // if (!token) {
//   //   return <Navigate to="/Login" replace />;
//   // }

//     if (isLoading) {
//         return (
//             <div className='flex h-screen items-center justify-center'>
//                 <Loader className='animate-spin' />
//             </div>
//         )
//     }


//   if (isError) {
//     return <Navigate to="/Login" state={{ from: location }} replace />;
//   }

//   // console.log("user",user)


//   if(!user){
//   return <Navigate to='/Login' state={{from:location}} replace />
// }

//   // if (isSuccess) {
//   //   return children;
//   // }

//   return children;
// }

// export default ProtectedRoute;


import { useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { useLocation, Navigate } from "react-router";
import { useEffect } from "react";
import api from "../../lib/apiClient";
import useAuthStore from "../../lib/store/authStore";

function ProtectedRoute({ children }) {
  const location = useLocation();

  const { user, token, clearAuth, setAuth } = useAuthStore();

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ["currentUser"],

    queryFn: async () => {
      const response = await api.get("/auth/profile", {
        headers: {
          authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    },

    enabled: !!token,
    retry: 1,
  });

  useEffect(() => {
    if (isError) {
      clearAuth();
    }
  }, [isError, clearAuth]);

  useEffect(() => {
    if (isSuccess && data && token) {
      setAuth(data.user ?? data, token);
    }
  }, [isSuccess, data, token, setAuth]);

  if (!token) {
    return (
      <Navigate to="/login" state={{ from: location }} replace />
    );
  }

  if (isLoading || (isSuccess && !user)) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader className="animate-spin" />
      </div>
    );
  }

  if (isError) {
    return (
      <Navigate to="/login" state={{ from: location }} replace />
    );
  }

  if (!user) {
    return (
      <Navigate to="/login" state={{ from: location }} replace />
    );
  }

  console.log("User from store:", user);
  console.log("User from API:", data);

  return children;
}

export default ProtectedRoute;
