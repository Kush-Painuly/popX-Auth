import { BrowserRouter, Route, Routes } from "react-router-dom";
import WelcomeScreen from "../pages/WelcomeScreen";
import LoginScreen from "../pages/LoginScreen";
import SignupScreen from "../pages/SignupScreen";
import AccountSettingsScreen from "../pages/AccountSettingsScreen";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<WelcomeScreen />} />
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/signup" element={<SignupScreen />} />
                <Route
                    path="/account"
                    element={<AccountSettingsScreen />}
                />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter