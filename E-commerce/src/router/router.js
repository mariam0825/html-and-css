import {createBroswerRouter} from "react-router";
import Signup from "../auth/Signup/SignUp"
import login from "../auth/login/login"

export const router =createBroswerRouter([
    {
        path:"/",
        element:<Signup/>

    },
    {
        path:"/signup",
        element:<Signup/>
    },
    {

    }
])