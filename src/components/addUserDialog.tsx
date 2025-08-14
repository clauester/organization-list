import { useState, type ReactNode } from "react"
import { Button } from "./ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import type { OrganizationsType, OrganizationUserType } from "../types/organizationsType"
import { useOrganizations } from "../customHooks/useOrganizations"
import { useForm, type SubmitHandler } from "react-hook-form"

interface AddUserProps {
    children: ReactNode,


}

export const AddUserDialog = ({ children }: AddUserProps) => {
    const [isCheckBox, setIsCheckBox] = useState<boolean>(false)
    // const {AddUserOrganization, organizations} = useOrganizations()

    const {
        register,
        handleSubmit,
        
    } = useForm<OrganizationUserType>()

    const onSubmit: SubmitHandler<OrganizationUserType> = (data) => console.log(data)


    const handleCheckBox = () => {
        setIsCheckBox(prev => !prev)
    }
    const handleAddUserOrg = () => {
        // AddUserOrganization()
    }
    return (
        <Dialog>
            <form onSubmit={handleSubmit(onSubmit)} >
                <DialogTrigger asChild>
                    {children}
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add new user</DialogTitle>
                        <DialogDescription>
                            by adding a new user you are giving them permission to make changes.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name-1" className="uppercase">Read Carefully</Label>
                            <Input id="name-1" name="name" defaultValue={"Pedro Duarte"} />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="name-1" className="uppercase">Full Name</Label>
                            <Input id="name-1"
                                defaultValue="Pedro Duarte"
                                {...register("fullName")}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="useremail" className="uppercase">Email</Label>
                            <Input id="useremail"

                                defaultValue="micorreo@gmail.com"
                                type="email"
                                {...register("email")}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <div className="w-full text-center">

                            <div className="flex items-center space-x-2 my-3 ">
                                <input type="checkbox" id="terms" onChange={handleCheckBox} />
                                <Label htmlFor="terms">Accept terms and conditions</Label>
                            </div>
                            {/* <Button 
                    type="submit"
                    className="w-full"
                     
                    disabled={!isCheckBox}>
                        Add User
                    </Button> */}
                            <input type="submit" value="submit" />
                        </div>

                    </DialogFooter>
                </DialogContent>

            </form>
        </Dialog>
    )
}
