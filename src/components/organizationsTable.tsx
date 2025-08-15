import { createColumnHelper, flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import type { OrganizationsType } from "../types/organizationsType";
import TableButtons from "./tableButtons";
import { AddUserDialog } from "./addUserDialog";

type OrgTableType = {
    props: OrganizationsType[]
}

const OrganizationsTable = (props: { props: OrganizationsType[] }) => {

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
        columnHelper.display({
            id: 'action',
            header: () => 'Actions',
            cell: () => <TableButtons/>,    
        }),




    ]

    const table = useReactTable<OrganizationsType>({
        data: props.props,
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