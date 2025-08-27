import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex justify-center items-center h-screen">
      <form className="bg-white p-6 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full px-3 py-2 border rounded-md mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full px-3 py-2 border rounded-md mb-3"
        />
        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600"
        >
          Login
        </button>
        <p className="mt-4 text-sm">
          Don’t have an account?{" "}
          <Link href="/register" className="text-red-500 hover:underline">Register</Link>
        </p>
      </form>
    </div>
  );
}
