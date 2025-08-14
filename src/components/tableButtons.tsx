import { AddUserDialog } from "./addUserDialog";
import { Button } from "./ui/button";


const TableButtons = () => {


    return (
        <div className="flex justify-center gap-3">

            <Button variant="default">Users</Button>
            <Button variant="secondary">Update</Button>
            <AddUserDialog >
                <Button variant="outline">Add User</Button>
            </AddUserDialog>
            <Button variant="destructive">Delete</Button>

        </div>
    )


}

export default TableButtons;