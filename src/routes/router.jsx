import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
    {
        path: '/',
        element: <h1>Home layout</h1>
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