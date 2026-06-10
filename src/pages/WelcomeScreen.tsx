import { useNavigate } from "react-router-dom";

export default function WelcomeScreen() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
            <div className="min-h-screen w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="h-29rem bg-gray-50 flex items-center justify-center">
                    <div className="text-gray-300 text-sm">Illustration Placeholder</div>
                </div>
                <div className="p-6 text-center">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        Welcome to PopX
                    </h1>
                    <p className="text-gray-500 mt-2 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                    </p>
                    <div className="mt-6 space-y-3">
                        <button
                            onClick={() => navigate("/signup")}
                            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:opacity-90 transition"
                        >
                            Create Account
                        </button>
                        <button
                            onClick={() => navigate("/login")}
                            className="w-full bg-purple-100 text-purple-700 py-3 rounded-lg font-medium hover:bg-purple-200 transition"
                        >
                            Already Registered? Login
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}