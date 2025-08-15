import { Outlet } from "react-router-dom";
import NavBar from "../components/navBar";
import OrganizationsList from "../components/organizationsList";
import SideBar from "../components/sideBar";


const HomePage = () => {


    return(
        <div className="h-lvh w-screen flex">
            <SideBar/>
            <div className="w-full ">
                <NavBar/>
                <Outlet />
            </div>

        </div>
    )
}

export default HomePage;