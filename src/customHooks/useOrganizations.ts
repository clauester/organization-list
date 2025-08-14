import { useState } from "react"
import type { OrganizationsType, OrganizationUserType } from "../types/organizationsType"
import { OrganizationsResponse } from "../lib/organizationsData"


export const useOrganizations = () => {
 const [organizations, setOrganizations ] = useState<OrganizationsType[]>(OrganizationsResponse)
    
 

 const AddUserOrganization = (user: OrganizationUserType, org: OrganizationsType) =>{

    const orgExist= organizations.find((value) => value.id === org.id )

    if(orgExist){
        const userExist = orgExist.users.find((value) => value.email === user.email)
        if(!userExist){

            setOrganizations((prev) => prev.map((data) => 
                data.id === org.id ?
            {...data, users: [...data.users, user]} : data
            
        ))
        }else{
            console.log("usuario ya esta agregado")
        }
        
    }else{
        console.log("Organizacion no existe")
    }

 }
 const getUsersOrg = () => {

    organizations.map(val => console.log("usuarios: ", val.users))
 }

 return{organizations,AddUserOrganization,getUsersOrg}

}