import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import PlantDetails from "../pages/PlantDetails";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import MyProfile from "../pages/MyProfile";
import Plants from "../pages/Plants";
import PriviteRoute from "../provider/PriviteRoute";




export const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path: '/plants',
                element: <Plants></Plants>
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/signup',
                element: <SignUp></SignUp>
            },
            {
                path: '/plants/:plantId',
                element: <PriviteRoute>
                    <PlantDetails></PlantDetails>
                </PriviteRoute>
            },
            {
                path: '/myprofile',
                element: <PriviteRoute>
                    <MyProfile></MyProfile>
                </PriviteRoute>
            },
        ]
    },
    {
        path: '/auth',
        element: <h1>Auth layout</h1>
    },
    {
        path: '/tree',
        element: <h1>Tree layout</h1>
    },
    {
        path: '/*',
        element: <h1>Error 404</h1>
    }
])

export default router;