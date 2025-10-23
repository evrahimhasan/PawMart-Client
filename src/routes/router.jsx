import { createBrowserRouter } from "react-router";
import HomeLayout from "../layout/HomeLayout";
import Home from "../pages/Home";
import About from "../components/About";
import Career from "../components/Career";
import PlantDetails from "../pages/PlantDetails";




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
                path: '/about',
                element: <About></About>
            },
            {
                path: '/career',
                element: <Career></Career>
            },
            {
                path: '/plants/:plantId',
                element: <PlantDetails></PlantDetails>
            }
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