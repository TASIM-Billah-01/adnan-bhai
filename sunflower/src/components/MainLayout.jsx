import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const MainLayout = () => {
    return (
        <div>
            <section>
                <Navbar></Navbar>
                <Outlet></Outlet>
            </section>
        </div>
    );
};

export default MainLayout;