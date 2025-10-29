 


"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    companyName: "",
  });

  const [message, setMessage] = useState(""); // ✅ Success/Error message
  const [isSuccess, setIsSuccess] = useState(false); // ✅ Color ke liye flag
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // ✅ Email validation: must include "@" and "gmail"
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!emailPattern.test(form.email)) {
      setMessage("❌ Please enter a valid Gmail address (e.g., example@gmail.com).");
      setIsSuccess(false);
      return;
    }

    // ✅ Contact number validation: exactly 10 digits only
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(form.contactNumber)) {
      setMessage("❌ Contact number must be exactly 10 digits (only numbers allowed).");
      setIsSuccess(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5062/api/admin/register", form);
      
      setMessage("🎉 Registration successful!...");
      setIsSuccess(true);

      setTimeout(() => {
        router.push("/"); // login page par le jao
      }, 2000); // 2 seconds baad redirect
      
    } catch (err) {
      console.error(err.response?.data || err);
      setMessage(err.response?.data?.message || "❌ Registration failed. Please try again.");
      setIsSuccess(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-4">
      <div className="bg-[#F8FFFF] p-6 sm:p-8 rounded-2xl shadow-lg border border-[#81D8D0]/50 w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-center text-[#00796B]">
          Register to Indas Printing
        </h2>

        {/* ✅ Message box */}
        {message && (
          <div
            className={`text-center mb-4 p-2 rounded-lg font-medium ${
              isSuccess ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
            required
          />
          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            value={form.contactNumber}
            onChange={handleChange}
            className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
            required
          />
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={form.companyName}
            onChange={handleChange}
            className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
            required
          />

          <button
            type="submit"
            className="bg-[#00A693] text-white py-3 rounded-xl hover:bg-[#00796B] transition shadow-md font-semibold"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <a href="/" className="text-[#00796B] font-semibold hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
