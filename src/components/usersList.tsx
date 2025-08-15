
import { useEffect } from "react"
import { useOrganizations } from "../hooks/useOrganizations"
import OrganizationsTable from "./organizationsTable"
import { orgService } from "@/services/organizationService"
import UsersTable from "./usersTable"
import { OrganizationsResponse } from "@/lib/organizationsData"
import { userResponse } from "@/lib/userData"

const UsersList = () =>{

    

    
    const orgs = OrganizationsResponse
    const users = userResponse
    

    
return(
    <div   className="bg-[#F0F0F0] h-full">
        <div className="flex justify-between mx-5 pt-4 tex">
            <h2 className="text-xl uppercase font-medium">Users List</h2>
            <p>Admin/Organization List</p>
        </div>
        <div>

        </div>
        <div className="border mx-16 my-9 shadow-xl rounded-md" >

        <div className="flex justify-between mx-8 my-5">
            <h2 className="text-xl font-semibold">Users</h2>
            
            <div>
            <input type="text" placeholder="Ingrese texto" />
            <button>Add User</button>
            </div>
        </div>
            
            <UsersTable org={orgs} user={users} />

        </div>
        

    </div>
)
}

export default UsersList