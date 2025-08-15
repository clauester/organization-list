import { OrganizationsResponse } from "@/lib/organizationsData";
import { userResponse } from "@/lib/userData";
import type { IOrgService } from "@/types/organizationServiceType";
import type { OrganizationsType, OrganizationUserType } from "@/types/organizationsType";

const orgs: OrganizationsType[] = OrganizationsResponse
const users:OrganizationUserType[] = userResponse

class OrganizationService implements IOrgService{
    getOrganizations(): OrganizationsType[] {
        return orgs
    }
    getUsers(): OrganizationUserType[] {
        return users
    }

}

export const orgService = new OrganizationService();