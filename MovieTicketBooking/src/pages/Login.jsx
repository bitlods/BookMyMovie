import { ErrorMessage, Form, Formik } from "formik";
import { Home,ArrowRight,Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { React,useState } from "react";
import { customerLoginValidation } from "../formik/FormValication";
import axios from "axios";
import { getErrorMessage, serverUrl } from "../utils/Infos";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { Link, useNavigate } from "react-router-dom";
 import {jwtDecode} from "jwt-decode";

const Login = ({onLogin}) => {
  const [showPassword, setShowPassword] = useState(false);
  //const [searchParam] = useSearchParams();
  const navigate = useNavigate();

  //const verifiedEmail = searchParam.get("email")

  const handlePassworModeChange = () => {
    setShowPassword((prev) => !prev);
  };

  const addSigninData = async (data) => {
    try {
      console.log("Sending data to backend:", data); // is not printing in the console
      const response = await axios.post(`${serverUrl}auth/signin`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Server Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("POST /auth/signin failed:", err);
      throw err;
    }
  };


const signUpMutation = useMutation({
  mutationKey: ["customer-signin"],
  mutationFn: addSigninData,
 onSuccess: (data) => {
  const { token } = data;

  // Save token
  localStorage.setItem("token", token);

  // Decode token
  const decoded = jwtDecode(token);
  console.log("Decoded token:", decoded);

  // Check role
  if (decoded.role === "ADMIN") {
    toast.success("Logged in as Admin ✅");
    navigate("/admin");
    if (onLogin) onLogin();  
  } else {
    toast.success("Login Successfully ✅");
    navigate("/");
    if (onLogin) onLogin();   
  }
},
    onError: (error) => {
      console.error("Signup error:", error);
      toast.error(getErrorMessage(error));
    },
  });

  const handleSignUpClick = () => {
    navigate("/register");
  };

  const handleForgetClick = () => {
    navigate("/forget");
  };

  return (
   <section className="w-full min-h-screen bg-gradient-to-br from-[#1e1e2f] to-[#0f0f1a] flex items-center justify-center px-4 py-6">
    {/* Home button at top-right */}
      <Link
        to="/"
        className="absolute top-4 right-4 z-50 flex items-center gap-2 px-5 py-2.5 bg-yellow-500 text-white font-bold text-lg rounded-xl shadow-md hover:bg-yellow-600 hover:scale-105 transition-all duration-300"
      >
        <Home className="w-6 h-6" />
        Home
      </Link>
  <div className="flex flex-col-reverse lg:flex-row items-center w-full max-w-6xl bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl">
      
    {/* Left - Movie Card */}
    <div className="w-full max-w-6xl lg:w-1/2 flex flex-col items-center justify-center text-white p-8 bg-gradient-to-br from-black to-gray-1700">
      <img
        src="https://th.bing.com/th/id/R.ee2817ca5fc3ac232191b9fe7d2b36b3?rik=YEga51p%2fAZZ%2f2A&riu=http%3a%2f%2fwww.gannett-cdn.com%2f-mm-%2fdd14e2463cc48e8f3ddb194c9ec3d4f1def372f9%2fc%3d0-1028-4075-3330%26r%3dx1683%26c%3d3200x1680%2flocal%2f-%2fmedia%2f2016%2f01%2f31%2fIAGroup%2fDesMoines%2f635898641912203091-ThinkstockPhotos-487573379.jpg&ehk=4cyBsFvaI%2fXMqjifvLHzCV2ksqgWaeDNgABZrzY52YA%3d&risl=&pid=ImgRaw&r=0"
        alt="Movie Night"
        className="rounded-xl shadow-lg w-72 h-44 object-cover mb-4"
      />
      <h2 className="text-3xl font-bold text-yellow-400 mb-2">BookMyMovie</h2>
      <p className="text-sm text-center text-gray-300 mb-4 max-w-[300px]">
        Login to reserve tickets, view showtimes, and enjoy exclusive cinema deals.
      </p>
      <div className="flex items-center text-sm space-x-2">
        <span>Let’s Begin</span>
        <ArrowRight className="bg-yellow-400 text-black rounded-full w-6 h-6 p-1" />
      </div>
    </div>

    {/* Right - Login Form */}
    <div className="w-full lg:w-1/2 bg-white/80 p-8 lg:p-12 flex flex-col justify-center">
      <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">Login to Continue</h1>
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={customerLoginValidation}
        onSubmit={(val) => {
          console.log("Formik submitted:", val);
          signUpMutation.mutate(val);
        }}
      >
        {({ handleChange, handleBlur, values }) => (
          <Form className="space-y-5">
            {/* Email Field */}
            <div className="relative">
              <Mail className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                name="email"
                placeholder="Email"
                className="pl-10 pr-4 py-2 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
              />
              <ErrorMessage name="email" component="p" className="text-xs text-red-500 mt-1" />
            </div>

            {/* Password Field */}
            <div className="relative">
              <LockKeyhole className="absolute top-3 left-3 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className="pl-10 pr-10 py-2 w-full rounded-xl border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:outline-none shadow-sm"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
              />
              {showPassword ? (
                <EyeOff
                  className="absolute top-3 right-3 w-5 h-5 text-gray-500 cursor-pointer"
                  onClick={handlePassworModeChange}
                />
              ) : (
                <Eye
                  className="absolute top-3 right-3 w-5 h-5 text-gray-500 cursor-pointer"
                  onClick={handlePassworModeChange}
                />
              )}
              <ErrorMessage name="password" component="p" className="text-xs text-red-500 mt-1" />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2 bg-yellow-400 hover:bg-yellow-500 text-white font-bold rounded-xl transition-all duration-200 shadow-md"
            >
              Login {signUpMutation.isPending && <Loader />}
            </button>

            {/* Divider */}
            <div className="flex items-center text-xs text-gray-500">
              <hr className="flex-grow border-t" />
              <span className="mx-2">OR</span>
              <hr className="flex-grow border-t" />
            </div>

            {/* Sign Up */}
            <p className="text-sm text-center">
              New here?{" "}
              <span className="text-blue-600 hover:underline cursor-pointer" onClick={handleSignUpClick}>
                Create an account
              </span>
            </p>

             {/* Forget password */}
            <p className="text-sm text-center">
               Forgot password?{" "}
              <span className="text-blue-600 hover:underline cursor-pointer" onClick={handleForgetClick}>
               Click here
              </span>
            </p>
          </Form>
        )}
      </Formik>
    </div>
  </div>
</section>

  );
};

export default Login;
