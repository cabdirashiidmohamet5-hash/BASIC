import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "../../lib/apiClient";
import { extractErrorMessages } from "../../util/errorUtils";
import useAuthStore from "../../lib/store/authStore";

function LoginForm() {
  
  const {setAuth} =useAuthStore();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState(null);

  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  

  const loginMutation = useMutation({
  mutationFn: async (userData) => {
    const response = await api.post("/auth/login", userData);
    return response.data;
  },

  onSuccess: (data) => {
    console.log("success data:", data);

    if (data.token) {
      setAuth(null, data.token);
      navigate("/dashboard");
    }
  },

  onError: (error) => {
    console.error("err", error);
    setError(extractErrorMessages(error));
  },
});


  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!formValues.email || !formValues.password) {
      setError("All fields are required");
      return;
    }

    loginMutation.mutate({
      email: formValues.email,
      password: formValues.password,
    });
  }

  return (
    <Card className="w-full border-border">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl text-center">
          sign in
        </CardTitle>

        <CardDescription className="text-sm text-muted-foreground">
          Enter your details below to sign in
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 pb-4 pt-0">
          {error && 
          (
            <p className="text-sm text-red-500">{error}</p>
          )
          }

          <div className="space-y-2">
            <div className="text-sm font-medium text-left">
              email
            </div>

            <input
              name="email"
              type="email"
              value={formValues.email}
              placeholder="john.doe@example.com"
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-left">
              password
            </div>

            <input
              name="password"
              type="password"
              value={formValues.password}
              placeholder="**********"
              onChange={handleInputChange}
              required
            />
          </div>

          <div>
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full cursor-pointer"
            >
              {loginMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <LoaderCircle className="animate-spin" />
                  Login Account...
                </span>
              ) : (
                "Login Account"
              )}
            </Button>
          </div>
        </CardContent>

        <CardFooter className="flex justify-center pt-0">
          <div className="text-center text-sm">
            don't have an account?{" "}
            <a
              onClick={() => navigate("/Register")}
              className="text-primary hover:underline cursor-pointer"
            >
              create one
            </a>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}

export default LoginForm;
