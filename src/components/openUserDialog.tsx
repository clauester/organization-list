import type { ReactNode } from "react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Label } from "@radix-ui/react-label";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { AddUserDialog } from "./addUserDialog";
import type { OrganizationsType, OrganizationUserType } from "@/types/organizationsType";

type UserSheetProps = 
{children:  ReactNode, org: OrganizationsType[], 
    assoc: (user: number, orgId: number, users: OrganizationUserType[]) => void,
    orgunique: OrganizationsType, user: OrganizationUserType[]}

const UserSheet = ({children, org, user, orgunique, assoc}: UserSheetProps) => {
    
    // const gotElement = ():OrganizationsType => {
        
    //     const element = org.find((val) => val.id === orgId) 
    //     return element ? element : {id: 1, name: "prueba",users: [{email: "gmail.com", fullName:"juan", id: 9}]}
    // } 

    
    
    return(
        <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Users List</SheetTitle>
          <SheetDescription>
            Oganization LDT users list.
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
            {orgunique.users.length !== 0? orgunique.users.map((val) => (

          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name">Name</Label>
            <p>{val.fullName}</p>
          </div>
            )) : <p>No se encontraron usuarios </p>}

        </div>
        <SheetFooter>
            <AddUserDialog org={orgunique} users={user} assoc={assoc}> 
                <Button type="submit">Add user</Button>
            </AddUserDialog>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
    )
}


export default UserSheet;