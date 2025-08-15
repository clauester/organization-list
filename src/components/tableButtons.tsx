import type { OrganizationsType, OrganizationUserType } from "@/types/organizationsType";
import { AddUserDialog } from "./addUserDialog";
import UserSheet from "./openUserDialog";
import { Button } from "./ui/button";
import { useOrganizations } from "@/hooks/useOrganizations";

type TableButtonsProps = {
    org: OrganizationsType[],
    orgunique: OrganizationsType,
    users: OrganizationUserType[]
    assoc: (user: number, orgId: number, users: OrganizationUserType[]) => void
}



const TableButtons = ({ org, users, orgunique, assoc }: TableButtonsProps) => {


    return (
        <div className="flex justify-center gap-3">
            <UserSheet org={org} user={users} orgunique={orgunique} assoc={assoc}>
                <Button className="bg-[#007BFF] rounded-[35px] text-[10px] font-semibold h-8">Users</Button>
            </UserSheet>
            <Button className="bg-[#007BFF] rounded-[35px] text-[10px] font-semibold h-8">Update</Button>
            <Button variant="destructive"
                className="rounded-[35px] text-[10px] font-semibold h-8"
            // onClick={() => removeOrganization(orgId) }
            >
                Delete
            </Button>

        </div>
    )


}

export default TableButtons;