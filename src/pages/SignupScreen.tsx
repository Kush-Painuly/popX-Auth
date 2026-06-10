import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function SignupScreen() {
    const { setUser } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        email: "",
        password: "",
        company: "",
        isAgency: "yes",
    });

    const handleChange = (key: string, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const isDisabled =
        !form.fullName || !form.phone || !form.email || !form.password;

    const handleSubmit = () => {
        setUser({
            fullName: form.fullName,
            phone: form.phone,
            email: form.email,
            password: form.password,
            company: form.company,
            isAgency: form.isAgency,
        });

        navigate("/account");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 px-4">
            <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                <h1 className="text-3xl font-semibold text-gray-900 w-188">
                    Create your PopX account
                </h1>
                <div className="mt-6 space-y-4">
                    <div>
                        <label className="text-xs font-medium text-primary">
                            Full Name<span className="text-red-500">*</span>
                        </label>
                        <input
                            value={form.fullName}
                            onChange={(e) => handleChange("fullName", e.target.value)}
                            placeholder="Enter full name"
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-primary">
                            Phone Number<span className="text-red-500">*</span>
                        </label>
                        <input
                            value={form.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            placeholder="Enter phone number"
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-primary">
                            Email Address<span className="text-red-500">*</span>
                        </label>
                        <input
                            value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="Enter email address"
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-primary">
                            Password<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="password"
                            value={form.password}
                            onChange={(e) => handleChange("password", e.target.value)}
                            placeholder="Enter password"
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-primary">
                            Company Name
                        </label>
                        <input
                            value={form.company}
                            onChange={(e) => handleChange("company", e.target.value)}
                            placeholder="Enter company name"
                            className="input"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-700">
                            Are you an Agency? *
                        </label>

                        <div className="flex items-center gap-6 mt-2">
                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="radio"
                                    checked={form.isAgency === "yes"}
                                    onChange={() => handleChange("isAgency", "yes")}
                                />
                                Yes
                            </label>

                            <label className="flex items-center gap-2 text-sm">
                                <input
                                    type="radio"
                                    checked={form.isAgency === "no"}
                                    onChange={() => handleChange("isAgency", "no")}
                                />
                                No
                            </label>
                        </div>
                    </div>
                    <button
                        onClick={handleSubmit}
                        disabled={isDisabled}
                        className={`w-full py-3 rounded-lg font-medium transition mt-32 ${isDisabled
                            ? "bg-gray-300 text-white cursor-not-allowed"
                            : "bg-primary text-white hover:opacity-90"
                            }`}
                    >
                        Create Account
                    </button>
                </div>
            </div>
        </div>
    );
}