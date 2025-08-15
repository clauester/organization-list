import { SidebarTrigger } from "./ui/sidebar";


const NavBar = () => {

return(
    <div className="w-full  flex justify-between items-center p-3.5">
        <div className="flex" >
<SidebarTrigger />
        <p>Icono</p>

        </div>
        <div>
            <p>Usuario</p>
        </div>
    </div>
)
}

export default NavBar;