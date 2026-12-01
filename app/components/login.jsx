"use client";

import { SecureStorage } from "@/utils/secureStorage";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthAPI } from "../services/api";
import { ToastContainer, toast } from "react-toastify";

export default function Login () {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  // ✅ Get redirect from URL query params
  // const redirectPath = searchParams.get('redirect') || "/";
// ✅ Check if user is already logged in


  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('[Login] Form submitted');
    console.log('[Login] Credentials:', { email: credentials.email, password: '***' });
    
    if (!credentials.email.trim() || !credentials.password.trim()) {
      toast.error("Email and password are required.");
      return;
    }

    setLoading(true);
try {
  console.log('[Login] Calling AuthAPI.login...');
  const response = await AuthAPI.login(credentials);
  console.log('[Login] Login response:', response.data);

  // Get role safely
  const userRole = response.data?.role || response.data?.user?.role;

  if (!userRole) {
    throw new Error("Role missing from server response");
  }

  // Save role
  localStorage.setItem("role", userRole);

  // Update header instantly
  window.dispatchEvent(new Event("authChange"));

  toast.success("You are logged in. Welcome back!");

  // SIMPLE REDIRECT — NO redirectPath ANYMORE!
  setTimeout(() => {
    window.location.href = "/";   // Everyone goes to homepage after login
    // Or use this if you want editors to go to dashboard:
    // window.location.href = userRole === "editor" ? "/dashboard" : "/";
  }, 100);

} catch (error) {
  // Your existing error handling (keep exactly as is)
  console.error('[Login] Error:', error);
  console.error('[Login] Error response:', error.response?.data);
  console.error('[Login] Error status:', error.response?.status);
  
  const err = error.response?.data;
  const status = error.response?.status;

  if (status === 401) {
    toast.error("Invalid email or password");
  } else if (status === 403) {
    toast.error(err?.error || "Account blocked or not verified");
  } else if (status === 429) {
    toast.error("Too many attempts. Try again later.");
  } else {
    toast.error(err?.detail || "Log in failed. Please try again.");
  }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-50 max-w-2xl mx-auto mt-20 p-6 bg-white text-black rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Welcome back</h2>
        
        {/* ✅ Show redirect message if present */}
        {searchParams.get('expired') === '1' && (
          <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded">
            Your session has expired. Please log in again.
          </div>
        )}
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="text block font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#9C3B22] focus:border-[#9C3B22]"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="text block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#9C3B22] focus:border-[#9C3B22]"
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <a href="#" className="text font-medium text-[#9C3B22] hover:text-[#9C3B22]">
                Forgot your password?
              </a>
            </div>
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className={`text w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm font-medium text-white ${
                loading
                  ? "bg-[#9C3B22] cursor-not-allowed"
                  : "bg-[#9C3B22] hover:bg-[#7C2D18] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#9C3B22]"
              }`}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    ></path>
                  </svg>
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </button>
          </div>
        </form>
        <p className="text mt-6 text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link href="/register" className="font-medium text-[#9C3B22] hover:text-[#9C3B22]">
            Sign Up
          </Link>
        </p>
      </div>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </>
  );
}