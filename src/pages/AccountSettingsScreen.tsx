import { useAuth } from "../context/AuthContext";
import UserAccountAvatar from "../../public/user-account-avatar.png"

export default function AccountSettingsScreen() {
    const { user } = useAuth();

    if (!user) {
        return (
            <div className="p-6">
                No user found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center">
            <div className="w-full max-w-sm bg-white">

                {/* Header */}
                <div className="border-b px-5 py-4">
                    <h1 className="font-semibold text-gray-800">
                        Account Settings
                    </h1>
                </div>

                {/* Profile */}
                <div className="p-5">

                    <div className="flex items-center gap-4">

                        <div className="relative">

                            <img
                                src={UserAccountAvatar}
                                alt={user.fullName}
                                className="w-20 h-20 rounded-full object-cover"
                            />

                            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center text-white text-xs">
                                📷
                            </div>

                        </div>

                        <div>
                            <h2 className="font-semibold">
                                {user.fullName}
                            </h2>

                            <p className="text-sm text-gray-600">
                                {user.email}
                            </p>
                        </div>

                    </div>

                    <p className="mt-6 text-sm text-gray-700 leading-6">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                    </p>

                </div>

                <div className="border-t border-dashed mt-4" />
            </div>
        </div>
    );
}