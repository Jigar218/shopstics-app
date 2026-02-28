import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";

const SignupForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const schema = yup.object().shape({
    name: yup
      .string()
      .required("Name is required")
      .matches(/^[A-Za-z ]+$/, "Name must contain only alphabets")
      .min(2, "Name must be at least 2 characters"),

    email: yup
      .string()
      .required("Email is required")
      .email("Enter a valid email"),

    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await schema.validate(formData, { abortEarly: false });
      setErrors({});
      toast.success("Signup successful!");
      navigate("/login");
    } catch (validationErrors) {
      const formattedErrors = {};

      validationErrors.inner.forEach((err) => {
        if (!formattedErrors[err.path]) {
          formattedErrors[err.path] = err.message;
        }
      });

      setErrors(formattedErrors);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="sm:w-87.5 w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white mx-auto mt-5 mb-3 dark:bg-[#18181C] dark:border-gray-600"
    >
      <h1 className="text-gray-900 text-3xl mt-10 font-medium dark:text-white">
        Sign up
      </h1>
      <p className="text-gray-500 text-sm mt-2 dark:text-gray-400">
        Please create your account to continue
      </p>

      {/* NAME */}
      <div className="mt-6">
        <div className="flex items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2 dark:bg-[#18181C] dark:border-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-user-round-icon lucide-user-round"
          >
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </svg>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="border-none text-black outline-none ring-0 w-full dark:bg-[#18181C] dark:text-white"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        {errors.name && (
          <p className="text-red-500 text-xs text-left mt-1 px-4">
            {errors.name}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div className="mt-4">
        <div className="flex items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2 dark:bg-[#18181C] dark:border-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-mail-icon lucide-mail"
          >
            <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
            <rect x="2" y="4" width="20" height="16" rx="2" />
          </svg>
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="border-none text-black outline-none ring-0 w-full dark:bg-[#18181C] dark:text-white"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {errors.email && (
          <p className="text-red-500 text-xs text-left mt-1 px-4">
            {errors.email}
          </p>
        )}
      </div>

      {/* PASSWORD */}
      <div className="mt-4">
        <div className="flex items-center w-full bg-white border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2 dark:bg-[#18181C] dark:border-gray-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6B7280"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-lock-icon lucide-lock"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border-none text-black outline-none ring-0 w-full dark:bg-[#18181C] dark:text-white"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {errors.password && (
          <p className="text-red-500 text-xs text-left mt-1 px-4">
            {errors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-6 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 dark:bg-indigo-600"
      >
        Sign up
      </button>

      <p className="text-gray-500 text-sm mt-3 mb-11 dark:text-white">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-indigo-500 hover:underline dark:text-indigo-400"
        >
          Login here
        </Link>
      </p>
    </form>
  );
};

export default SignupForm;
