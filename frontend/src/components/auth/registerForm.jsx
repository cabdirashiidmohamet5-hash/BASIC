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
// import axios from "axios";
// import api from "../../lib/apiClient";
import api from "../../lib/apiClient";

// import { extractErrorMessages } from "../../util/errorUtils";
import { extractErrorMessages } from "../../util/errorUtils";
function RegisterForm() {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(null);

  function handleInputChange(e) {
    const { name, value } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  const registerMutation = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post("auth/register", userData);

      // console.log("response", response);
      return response.data;
    },

    onSuccess: (data) => {
      console.log("success data", data);
      navigate("/Login");
    },

    onError: (error) => {
      console.error("err", error);
      setError(extractErrorMessages(error));
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (
      !formValues.name ||
      !formValues.email ||
      !formValues.password ||
      !formValues.confirmPassword
    ) {
      setError("All fields are required");
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    registerMutation.mutate({
      name: formValues.name,
      email: formValues.email,
      password: formValues.password,
    });
  }

  return (
    <Card className="w-full border-border">
      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-xl text-center">Create an account</CardTitle>

        <CardDescription className="text-sm text-muted-foreground">
          Enter your details below to create an account
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4 pb-4 pt-0">
          <div className="space-y-2">
            <div className="text-sm font-medium text-left">Full Name</div>
            <input
              name="name"
              value={formValues.name}
              onChange={handleInputChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-left">Email</div>
            <input
              name="email"
              type="email"
              value={formValues.email}
              onChange={handleInputChange}
              placeholder="john.doe@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-left">Password</div>
            <input
              name="password"
              type="password"
              value={formValues.password}
              onChange={handleInputChange}
              placeholder="**********"
              required
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-left">
              Confirm Password
            </div>
            <input
              name="confirmPassword"
              type="password"
              value={formValues.confirmPassword}
              onChange={handleInputChange}
              placeholder="**********"
              required
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button
            type="submit"
            disabled={registerMutation.isPending}
            className="w-full cursor-pointer"
          >
            {registerMutation.isPending ? (
              <span className="flex items-center">
                <LoaderCircle className="animate-spin" />
                Create Account
              </span>
            ) : (
              "Create Account"
            )}
          </Button>
        </CardContent>

        <CardFooter className="flex justify-center pt-0">
          <div className="text-center text-sm">
            Already have an account?{" "}
            <a
              onClick={() => navigate("/Login")}
              className="text-primary hover:underline cursor-pointer"
            >
              Sign in
            </a>
          </div>
        </CardFooter>
      </form>
    </Card>
  );
}
export default RegisterForm;


