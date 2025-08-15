import { useState, type ChangeEvent, type ReactNode } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/card"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import type {  OrganizationsType, OrganizationUserType } from "../types/organizationsType"

import { useForm, type SubmitHandler } from "react-hook-form"
import { useOrganizations } from "@/hooks/useOrganizations"
import { toast } from "sonner"

interface AddUserProps {
    children: ReactNode,
    org: OrganizationsType,
    users: OrganizationUserType[],
   
    assoc: (user: number, orgId: number, users: OrganizationUserType[] ) => void
    


}

export const AddUserDialog = ({ children,org,users,assoc }: AddUserProps) => {
    const [isCheckBox, setIsCheckBox] = useState<boolean>(false)
    const [selectedValue , setSelectedValue] = useState<number| undefined>(undefined)
    // const {AddUserOrganization, organizations} = useOrganizations()

    const {
        register,
        handleSubmit,
        watch
        
    } = useForm<OrganizationUserType>()

    const onSubmit: SubmitHandler<OrganizationUserType> = (data) => {
       
        selectedValue ? assoc(selectedValue,org.id,users): toast.error("Opcion no valida") 
       
    
    }

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const selectOption = e.target.value
        console.log(selectOption)
        setSelectedValue(Number(selectOption))
    }


    const handleCheckBox = () => {
        setIsCheckBox(prev => !prev)
    }
    const handleAddUserOrg = () => {
       
    }

    return (
        <Dialog>
                <DialogTrigger asChild>
                    {children}
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleSubmit(onSubmit)} >
                    <DialogHeader>
                        <DialogTitle>Add new user</DialogTitle>
                        <DialogDescription>
                            by adding a new user you are giving them permission to make changes.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        {/* <div className="grid gap-3">
                            <Label htmlFor="name-2" className="uppercase">Read Carefully</Label>
                            <input  {...register("id")} type="number" />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="fullName" className="uppercase">Full Name</Label>
                            <input 
                                {...register("fullName")}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="email" className="uppercase">Email</Label>
                            <input 
                                type="email"
                                {...register("email")}
                            />
                        </div> */}


                        <div className="grid gap-3 mt-5">
                            <Label htmlFor="users" className="uppercase">Usuarios</Label>

                            <select name="users" onChange={handleChange} >
                                {users.map((val) => (
                                    <option value={val.id}>{val.fullName}</option>
                                ))}
                            </select>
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
                            <input type="submit" value="submit" className="bg-blue-600 w-full py-2 rounded-2xl" />
                        </div>

                    </DialogFooter>
            </form>
                </DialogContent>

        </Dialog>
    )
}
