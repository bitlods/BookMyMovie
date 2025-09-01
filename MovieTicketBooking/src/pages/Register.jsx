import { ErrorMessage, Form, Formik } from "formik";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  User,
  UserCircle,
  Home,
} from "lucide-react";
import React, { useState } from "react";
import { UserSignupSchema } from "../formik/FormValication";
import axios from "axios";
import { getErrorMessage, serverUrl } from "../utils/Infos";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { Link, useNavigate } from "react-router-dom";
const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  //const [searchParam] = useSearchParams();
  const navigate = useNavigate();

  //const verifiedEmail = searchParam.get("email")

  const handlePassworModeChange = () => {
    setShowPassword((prev) => !prev);
  };

  const addSignUpData = async (data) => {
    try {
      console.log("Sending data to backend:", data); // is not printing in the console
      const response = await axios.post(`${serverUrl}auth/signup`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Server Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("POST /auth/signup failed:", err);
      throw err;
    }
  };

  const signUpMutation = useMutation({
    mutationKey: ["customer-signup"],
    mutationFn: addSignUpData,
    onSuccess: () => {
      toast.success("Account Created Successfully");
      setTimeout(() => {
        navigate("/login");
      }, 500);
    },
    onError: (error) => {
      console.error("Signup error:", error);
      toast.error(getErrorMessage(error));
    },
  });

  const handleSignInClick = () => {
    navigate("/login");
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-[#1b1b2f] to-[#0d0d1a] flex justify-center items-center relative px-4">
      {/* Home button at top-right */}
      <Link
        to="/"
        className="absolute top-4 right-4 z-50 flex items-center gap-2 px-5 py-2.5 bg-yellow-500 text-white font-bold text-lg rounded-xl shadow-md hover:bg-yellow-600 hover:scale-105 transition-all duration-300"
      >
        <Home className="w-6 h-6" />
        Home
      </Link>

      {/* Poster BG or Movie Light */}
      <div className="absolute inset-0 opacity-30 z-0">
        <img
          src="https://static.stacker.com/s3fs-public/MoviesFilmreelBlueE7GE_1.png"
          alt="Movie Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Registration Card */}
      <article className="relative z-10 bg-white/10 backdrop-blur-2xl shadow-2xl rounded-3xl w-full max-w-lg p-8 space-y-6">
        <h1 className="text-center text-3xl font-bold text-yellow-400">
          Create Your Account
        </h1>

        <Formik
          initialValues={{
            username: "",
            email: "",
            phoneNo: "",
            gender: "",
            location: "",
            password: "",
            cpassword: "",
          }}
          validationSchema={UserSignupSchema}
          // validationSchema={null}

          onSubmit={(val) => {
            // eslint-disable-next-line no-unused-vars
            const { cpassword, ...dataToSend } = val;
            console.log("Formik submitted:", dataToSend);
            signUpMutation.mutate(val);
          }}
        >
          {({ handleChange, handleBlur, values }) => (
            <Form className="space-y-4 text-white">
              {/* <pre className="text-xs mt-2 bg-black-100 p-2 rounded">
                 {JSON.stringify(values, null, 2)}
                 </pre> */}
              {/* Name */}
              <div className="relative">
                <User className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type="text"
                  name="username"
                  placeholder="Full Name"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.username}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                <ErrorMessage
                  name="username"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.email}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                <ErrorMessage
                  name="email"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <Phone className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type="text"
                  name="phoneNo"
                  placeholder="Phone"
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,10}$/.test(value)) handleChange(e);
                  }}
                  onBlur={handleBlur}
                  value={values.phoneNo}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                <ErrorMessage
                  name="phoneNo"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              {/* Gender */}
              <div className="relative">
                <UserCircle className="absolute left-3 top-3 text-yellow-400" />

                <select
                  name="gender"
                  value={values.gender}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                >
                  <option
                    value=""
                    disabled
                    hidden
                    className="text-gray-400 bg-gray-900"
                  >
                    Select Gender
                  </option>
                  <option
                    value="Male"
                    className="text-white bg-gray-800 hover:bg-yellow-400 hover:text-black"
                  >
                    Male
                  </option>
                  <option
                    value="Female"
                    className="text-white bg-gray-800 hover:bg-yellow-400 hover:text-black"
                  >
                    Female
                  </option>
                  <option
                    value="Other"
                    className="text-white bg-gray-800 hover:bg-yellow-400 hover:text-black"
                  >
                    Other
                  </option>
                </select>

                <ErrorMessage
                  name="gender"
                  component="p"
                  className="text-xs text-red-500 mt-1 ml-1"
                />
              </div>

              {/* Phone */}
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type="text"
                  name="location"
                  placeholder="Location"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.location}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                <ErrorMessage
                  name="location"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.password}
                  className="w-full pl-10 pr-10 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                {showPassword ? (
                  <EyeOff
                    className="absolute right-3 top-3 text-white cursor-pointer"
                    onClick={handlePassworModeChange}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 text-white cursor-pointer"
                    onClick={handlePassworModeChange}
                  />
                )}
                <ErrorMessage
                  name="password"
                  component="p"
                  className="text-xs text-red-500 mt-1"
                />
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <LockKeyhole className="absolute left-3 top-3 text-yellow-400" />
                <input
                  type="password"
                  name="cpassword"
                  placeholder="Confirm Password"
                  value={values.cpassword}
                  onBlur={handleBlur}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-yellow-400 focus:ring-2 focus:ring-yellow-300"
                />
                {values.password &&
                  values.cpassword &&
                  values.password === values.cpassword && (
                    <p className="text-xs text-green-500 mt-1">
                      Password matched ✅
                    </p>
                  )}
                {values.cpassword && values.password !== values.cpassword && (
                  <p className="text-xs text-red-500 mt-1">
                    Passwords do not match ❌
                  </p>
                )}
                {showPassword ? (
                  <EyeOff
                    className="absolute right-3 top-3 text-white cursor-pointer"
                    onClick={handlePassworModeChange}
                  />
                ) : (
                  <Eye
                    className="absolute right-3 top-3 text-white cursor-pointer"
                    onClick={handlePassworModeChange}
                  />
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className={`w-full bg-yellow-400 text-black font-semibold py-2 rounded-xl flex items-center justify-center transition hover:bg-yellow-500 ${
                    signUpMutation.isPending
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                >
                  Sign Up {signUpMutation.isPending && <Loader />}
                </button>
              </div>
              <p className="text-center text-sm text-gray-200">
                Already have an account?{" "}
                <span
                  className="text-yellow-400 hover:underline cursor-pointer"
                  onClick={handleSignInClick}
                >
                  Sign In
                </span>
              </p>
            </Form>
          )}
        </Formik>
      </article>
    </section>
  );
};

export default Register;
