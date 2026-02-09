import { Route, Routes } from "react-router-dom";
import "./App.css";
import Landing from "./pages/LandingPage";
import FindEvents from "./pages/FindEventsPage";
import SignInSignUpForm from "./components/SignInSignUpForm";
import EventDetailPage from "./pages/EventDetailPage";
import OraganizingFormPage from "./pages/OrganizingFormPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/ProfilePage";
import CreateProfile from "./pages/ProfileCreationFormPage";
import UpdateProfile from "./pages/UpdateProfilePage";
import ApplicentListingPage from "./pages/ApplicentListingPage";
import { ThemeProvider } from "@mui/material/styles";
import muiTheme from "./assets/muithere";

const publicRoutes = [
    { path: "/landing", element: <Landing /> },
    { path: "/login", element: <SignInSignUpForm /> },
    { path: "/register", element: <SignInSignUpForm /> },
    { path: "/eventdetail", element: <EventDetailPage /> },
    { path: "/", element: <FindEvents /> },
    { path: "/allapplicents", element: <ApplicentListingPage /> },
    { path: "/organise", element: <OraganizingFormPage /> },
    { path: "/profile", element: <Profile /> },
];

const protectedRoutes = [
];

const themedRoutes = [
    { path: "/profile/create", element: <CreateProfile /> },
    { path: "/profile/update", element: <UpdateProfile /> },
];

function App() {
    return (
        <div className="flex items-center justify-center flex-col lg:px-28 md:px-20 sm:px-10 box-border">
            <Routes>
                {publicRoutes.map(({ path, element }) => (
                    <Route key={path} path={path} element={element} />
                ))}
                {protectedRoutes.map(({ path, element }) => (
                    <Route key={path} path={path} element={<ProtectedRoute>{element}</ProtectedRoute>} />
                ))}
                {themedRoutes.map(({ path, element }) => (
                    <Route key={path} path={path} element={<ThemeProvider theme={muiTheme}>{element}</ThemeProvider>} />
                ))}
            </Routes>
        </div>
    );
}

export default App;
