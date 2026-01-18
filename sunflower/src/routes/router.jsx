import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../components/MainLayout";
import AllVisa from "../components/AllVisa";
import Register from "../components/Register";
import Login from "../components/Login";
import AddVisa from "../components/AddVisa";
import Details from "../components/Details";
import PrivateRoute from "./PrivateRoute";
import MyVisa from "../components/MyVisa";

export const routes = createBrowserRouter([
    {
        path : '/',
        element : <MainLayout></MainLayout>,
        children : [
            {
                path : '/allvisa',
                element : <AllVisa></AllVisa>
            },    
            {
                path : '/register',
                element : <Register></Register>
            },    
            {
                path : '/login',
                element : <Login></Login>
            },    
            {
                path : '/add-visa',
                element : <AddVisa></AddVisa>
            },    
            {
                path : '/all-visas',
                element : <AllVisa></AllVisa>,
                loader : () => fetch('http://localhost:5000/visas')
            },    
            {
                path : '/details/:id',
                element : <PrivateRoute>
                    <Details></Details>
                </PrivateRoute>,
                loader : ({params}) => fetch(`http://localhost:5000/visas/${params.id}`) 
            }    ,
            {
                path : '/my-visas',
                element : <PrivateRoute>
                    <MyVisa></MyVisa>
                </PrivateRoute>,
                loader : () => fetch(`http://localhost:5000/visas`)
            }    
        ]
    }
])