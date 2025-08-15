
import { useOrganizations } from "../hooks/useOrganizations"
import OrganizationsTable from "./organizationsTable"

const OrganizationsList = () =>{

    const { organizations } = useOrganizations()

return(
    <div   className="bg-[#F0F0F0] h-full">
        <div className="flex justify-between mx-5 pt-4 tex">
            <h2 className="text-xl uppercase font-medium">Organizations List</h2>
            <p>Admin/Organization List</p>
        </div>
        
        <div>

        </div>
        <div className="border mx-16 my-9 shadow-xl rounded-md" >

        <div className="flex justify-between mx-8 my-5">
            <h2 className="text-xl font-semibold">organizations</h2>
            {/* <button onClick={() => getUsersOrg()}  >mostrar usuarios</button> */}
            <div>
            <input type="text" placeholder="Ingrese texto" />
            <button>Add Org</button>
            </div>
        </div>
            
            <OrganizationsTable props={organizations}/>

        </div>
        

    </div>
)
}

export default OrganizationsList