

export type OrganizationsType = {
    id: number,
    name: string,
    users: OrganizationUserType[]

}

export type OrganizationUserType = {
    id:number,
    fullName: string,
    email: string
} 