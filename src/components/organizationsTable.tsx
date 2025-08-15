import { createColumnHelper, flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import type { OrganizationsType, OrganizationUserType } from "../types/organizationsType";
import TableButtons from "./tableButtons";
import { AddUserDialog } from "./addUserDialog";

type OrgTableType = {
    org: OrganizationsType[],
    user: OrganizationUserType[],
    assoc: (user: number, orgId: number, users: OrganizationUserType[]) => void
}

const OrganizationsTable = (props:OrgTableType ) => {

    const columnHelper = createColumnHelper<OrganizationsType>()

    const columns: ColumnDef<OrganizationsType, any>[] = [
        columnHelper.accessor("id", {
            header: () => 'id',
            cell: info => info.renderValue()
        }),

        columnHelper.accessor("name", {
            header: () => 'Nombre',
            cell: info => info.renderValue()
        }),
        columnHelper.accessor('id',{
            id: "actions",
            header: () => 'Actions',
            cell: (info) => {
                console.log(info.row.original)
            return (<TableButtons 
            // org={props.org[Number(info.renderValue())]}
            org={props.org}
            assoc={props.assoc}
            orgunique={info.row.original}
            users={props.user} /> ) }
        }),
    ]

    const table = useReactTable<OrganizationsType>({
        data: props.org,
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

export default OrganizationsTable;