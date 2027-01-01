import LoginForm from "../../components/auth/loginForm";
// import RegisterForm from "../../components/auth/registerForm";

function Login() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center bg-background">
      {/* <div className="absolute inset-0 bg-gradient-to-br from-secondary to-secondary/20 opacity-50"> */}
        <div className="z-10 w-full max-w-md px-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome Back
            </h1>
            <p className="text-muted-foreground ">
              We're glad to see you again!
            </p>
          </div>
          <LoginForm/>
        </div>
      </div>
    // </div>
  );
}

export default Login;
