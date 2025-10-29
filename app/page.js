// "use client";
// import { useState } from "react";
// import axios from "axios";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const router = useRouter();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5062/api/admin/login", form);

//       if (res.data && res.data.email) {
//         localStorage.setItem("user", JSON.stringify(res.data));
//         alert("Login successful!");
//         router.push("/chatbot");
//       } else {
//         alert("Unexpected server response!");
//       }
//     } catch (error) {
//       console.error("Login Error:", error);
//       alert(error.response?.data?.message || "Invalid login details");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-4">
//       <div className="bg-[#F8FFFF] p-6 sm:p-8 rounded-2xl shadow-lg border border-[#81D8D0]/50 w-full max-w-md">
//         <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-center text-[#00796B]">
//           Login to Indas Printing
//         </h2>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
//             required
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             className="border border-[#00CCCC]/40 rounded-xl p-3 focus:ring-2 focus:ring-[#00A693] focus:outline-none"
//             required
//           />

//           <button
//             type="submit"
//             className="bg-[#00A693] text-white py-3 rounded-xl hover:bg-[#00796B] transition shadow-md font-semibold"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-sm text-center mt-4 text-gray-600">
//           Don’t have an account?{" "}
//           <a href="/register" className="text-[#00796B] font-semibold hover:underline">
//             Register
//           </a>
//         </p>
//       </div>
//     </div>
//   );
// }


"use client";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState({ text: "", type: "" }); // 🔹 message state
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" }); // reset message
    try {
      const res = await axios.post("http://localhost:5062/api/admin/login", form);

      if (res.data && res.data.email) {
        localStorage.setItem("user", JSON.stringify(res.data));

        // ✅ Beautiful success message
        setMessage({
          text: "🎉 Login successful!...",
          type: "success",
        });

        // Delay redirect so user sees the message
        setTimeout(() => router.push("/chatbot"), 1500);
      } else {
        setMessage({
          text: "⚠️ Unexpected server response. Please try again.",
          type: "error",
        });
      }
    } catch (error) {
      console.error("Login Error:", error);
      setMessage({
        text: error.response?.data?.message || "❌ Invalid login details",
        type: "error",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#E0F7F6] to-[#81D8D0] p-4">
      <div className="bg-[#F8FFFF] p-6 sm:p-8 rounded-2xl shadow-lg border border-[#81D8D0]/50 w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-6 text-center text-[#00796B]">
          Login to Indas Printing
        </h2>

        {/* 🔹 Message Box */}
        {message.text && (
          <div
            className={`mb-4 text-center p-3 rounded-lg font-medium ${
              message.type === "success"
                ? "bg-green-100 text-green-700 border border-green-300"
                : "bg-red-100 text-red-700 border border-red-300"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a href="/register" className="text-[#00796B] font-semibold hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
