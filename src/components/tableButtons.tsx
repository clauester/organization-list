import { AddUserDialog } from "./addUserDialog";
import { Button } from "./ui/button";


const TableButtons = () => {


    return (
        <div className="flex justify-center gap-3">

            <Button className="bg-[#007BFF] rounded-[35px] text-[10px] font-semibold h-8">** Users</Button>
            <Button className="bg-[#007BFF] rounded-[35px] text-[10px] font-semibold h-8">Update</Button>
            {/* <AddUserDialog >
                <Button variant="outline">Add User</Button>
            </AddUserDialog> */}
            <Button variant="destructive">Delete</Button>

        </div>
    )


}

export default TableButtons;