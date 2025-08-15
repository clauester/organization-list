import { useState } from "react"
import type { OrganizationsType, OrganizationUserType } from "../types/organizationsType"
import { OrganizationsResponse } from "../lib/organizationsData"
import { set } from "react-hook-form"
import { toast } from "sonner"


export const useOrganizations = () => {

 const [organizations, setOrganizations ] = useState<OrganizationsType[]>(OrganizationsResponse)
    
 

//  const AddUserOrganization = (user: OrganizationUserType, org: OrganizationsType) =>{

//     const orgExist= organizations.find((value) => value.id === org.id )

//     if(orgExist){
//         console.log("org existe: ",orgExist)
//         const userExist = orgExist.users.find((value) => value.email === user.email)
//         if(!userExist){

//             setOrganizations((prev) => prev.map((data) => 
//                 data.id == Number(org.id) ?
//             {...data, users: [...data.users,user ]} : 
//             data
//             ))
            
//         console.log("usuario agregado")
//         }else{
//             console.log("usuario ya esta agregado")
//         }
        
//     }else{
//         console.log("Organizacion no existe")
//     }

//  }

    const removeOrganization = (orgId: number) =>{

        const orgsUpdated = organizations.filter((orgs) => orgs.id !== orgId)
        setOrganizations(orgsUpdated)

    }
    
 const getUsersOrg = () => {

    organizations.map(val => console.log(`organization: ${val.name}, usuarios: ${val.users.length}`))
 }

 const associateUser = (userId: number, orgId: number, users: OrganizationUserType[]) => {
    
    const orgExist= organizations.find((value) => value.id === orgId )

    if(orgExist){
        console.log("org existe: ",orgExist)
        const userExist = users.find((value) => value.id === userId)
        if(userExist){
            
            setOrganizations((prev) => prev.map((data) => 
                data.id == Number(orgId) ?
            {...data, users: [...data.users, userExist ]} : 
            data
            ))
            toast.success("Usuario agregado")
        console.log("usuario agregado")
        }else{
            console.log("usuario ya esta agregado")
        }
        
    }else{
        console.log("Organizacion no existe")
    }

 }

 return{organizations,getUsersOrg, removeOrganization, associateUser}

}