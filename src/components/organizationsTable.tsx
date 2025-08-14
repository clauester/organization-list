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
        <div className="w-full">
            <table className="w-full text-center">
                <thead>
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map(header => (
                                <th key={header.id}>

                                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}

                                </th>
                            ))}

                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map(row => (
                        <tr key={row.id}>

                            {row.getVisibleCells().map(cell => (
                                <td key={cell.id}>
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