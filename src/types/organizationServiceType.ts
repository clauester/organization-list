import type { OrganizationUserType, OrganizationsType } from "./organizationsType";


export interface IOrgService{
    getOrganizations(): OrganizationsType[],
    getUsers(): OrganizationUserType[], 
    // addToCart(shoe: ShoeType, quantity: number): void,
    // removeFromCart(shoeId: number): void
}