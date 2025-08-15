import { createColumnHelper, flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import type { OrganizationsType ,OrganizationUserType} from "../types/organizationsType";
import TableButtons from "./tableButtons";
import { AddUserDialog } from "./addUserDialog";

type OrgTableType = {
    
    user: OrganizationUserType[]
    org: OrganizationsType[]
}

const UsersTable = (props: OrgTableType) => {

    const filtered = (id: number): OrganizationsType => {
        const element = props.org.find((val) => val.id === id)
        
        if(element){
            return element

        }
        return {id: 1, name: "prueba",users: [{email: "gmail.com", fullName:"juan", id: 9}]}
    }

    const columnHelper = createColumnHelper<OrganizationUserType>()

    const columns: ColumnDef<OrganizationUserType | OrganizationUserType, any>[] = [
        columnHelper.accessor("id", {
            header: () => 'id',
            cell: info => info.renderValue()
        }),

        columnHelper.accessor("fullName", {
            header: () => 'Nombre Completo',
            cell: info => info.renderValue()
        }),
        columnHelper.accessor("email", {
            header: () => 'Email',
            cell: info => info.renderValue()
        }),
        columnHelper.accessor('id',{
            id: "actions",
            header: () => 'Actions',
            cell: (info) => 
            {
                console.log(info)
        
                
        }
        }),




    ]

    const table = useReactTable<OrganizationUserType>({
        data: props.user,
        columns,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className="w-full mb-3">
            <table className="w-full text-center">
                <thead className="bg-[#2A3042]">
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}  >
                            {headerGroup.headers.map(header => (
                                <th key={header.id} className="p-2.5 text-white ">

                                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}

                                </th>
                            ))}

                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map(row => (
                        <tr key={row.id} className="border-b">

                            {row.getVisibleCells().map(cell => (
                                <td key={cell.id} className="p-3">
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    )
}

export default UsersTable;