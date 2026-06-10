import { useState } from "react";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isDisabled = !email || !password;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
      <div className="min-h-screen w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
        <h1 className="text-3xl font-semibold text-gray-900 w-188">
          Sign in to your PopX account
        </h1>
        <p className="text-lg clr-1d font-normal opacity-55 mt-2 w-232px">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
        <div className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-primary">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-primary">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button
            disabled={isDisabled}
            className={`w-full py-3 rounded-lg font-medium transition ${
              isDisabled
                ? "bg-gray-300 text-white cursor-not-allowed"
                : "bg-primary text-white hover:opacity-90"
            }`}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}