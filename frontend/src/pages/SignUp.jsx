import { useState } from "react";
import api from "../api/axios.js";

const SignUp = () => {
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handelOnChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handelOnSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/signup", form);
      setMsg(res.data.message);
      
    } catch (error) {
        
      setMsg(error.res.data.message || "An error occurred");
    }
  };

  const inputClassName =
    "w-full rounded-lg border border-slate-600 bg-slate-900/70 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30";

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-800/90 p-6 text-white shadow-2xl shadow-black/20 sm:p-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Create your account
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Sign up to get started with your account.
          </p>
        </div>
        {msg && <div className="text-red-700">{msg}</div>}
        <form className="flex flex-col gap-5" onSubmit={handelOnSubmit}>
          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="name"
            >
              Name
            </label>
            <input
              className={inputClassName}
              onChange={handelOnChange}
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="email"
            >
              Email
            </label>
            <input
              className={inputClassName}
              onChange={handelOnChange}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium text-slate-200"
              htmlFor="password"
            >
              Password
            </label>
            <input
              className={inputClassName}
              onChange={handelOnChange}
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="Enter a password"
            />
          </div>
          <button
            className="mt-1 rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-800"
            type="submit"
          >
            Create account
          </button>
        </form>
      </section>
    </div>
  );
};

export default SignUp;
