import { useState } from "react"
import { OrganizationsResponse } from "../lib/organizationsData"
import type { OrganizationsType } from "../types/organizationsType"
import { useOrganizations } from "../customHooks/useOrganizations"
import OrganizationsTable from "./organizationsTable"

const OrganizationsList = () =>{

    const {AddUserOrganization, organizations,getUsersOrg } = useOrganizations()

return(
    <div>
        <div className="flex justify-between">
            <h2>Organizations List</h2>
            <p>Admin/Organization List</p>
        </div>
        
        <div>

        </div>
        <div className="flex justify-between mx-4">
            <h2>organizations</h2>
            <button onClick={() => getUsersOrg()}  >mostrar usuarios</button>
            <input type="text" placeholder="Ingrese texto" />
        </div>
            
            <OrganizationsTable props={organizations}/>

        

    </div>
)
}

export default OrganizationsList