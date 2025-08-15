import { Link } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,

  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,

} from "./ui/sidebar";

 import sideBarImg from "@/assets/admin-panel.png"

const SideBar = () => {
  return (
    // <div className=" h-full bg-blue-400 p-4">

    //     <p>Organizations</p>
    // </div>
    <Sidebar collapsible="offcanvas">
      <SidebarHeader className="bg-[#2A3042] flex  items-center" >
        
        <img src={sideBarImg} alt="" className="w-24"/>

        
      </SidebarHeader>
      <SidebarContent className="bg-[#2A3042]" >
        
        <SidebarGroup>
          <SidebarGroupLabel className="text-[#C3C0C0]">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="text-[#C3C0C0]">
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link to="/">
                    <span>Organizations</span>
                  </Link>
                </SidebarMenuButton>
                <SidebarMenuButton asChild>
                  <a href="/users">
                    <span>Users</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
    </Sidebar>
  
  );
};

export default SideBar;
