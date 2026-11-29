import {
  columnVisibilityFeature,
  createColumnHelper,
  createSortedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { CellViewerTable } from "@/components/common/table/cell-viewer.table"
import { EmployeeRowActions } from "@/features/employee/components/employee-row-actions"
import type {
  EmployeeEntity,
  EmployeeStatus,
} from "@/features/employee/model/employee.entity"

export const employeeTableFeatures = tableFeatures({
  rowPaginationFeature,
  rowSortingFeature,
  columnVisibilityFeature,
  rowSelectionFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    text: sortFn_text,
  },
})

const helper = createColumnHelper<
  typeof employeeTableFeatures,
  EmployeeEntity
>()

const STATUS_VARIANT: Record<
  EmployeeStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  active: "default",
  pending: "secondary",
  suspended: "outline",
  inactive: "outline",
  terminated: "destructive",
  banned: "destructive",
  archive: "secondary",
}

export const employeeColumns = helper.columns([
  helper.display({
    id: "select",
    enableSorting: false,
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        aria-label="Select all rows"
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected()}
        onCheckedChange={(checked) =>
          table.toggleAllPageRowsSelected(checked === true)
        }
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label={`Select ${row.original.code}`}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onCheckedChange={(checked) => row.toggleSelected(checked === true)}
      />
    ),
  }),
  helper.accessor("code", {
    header: ({ column }) => <CellViewerTable column={column} title="Code" />,
  }),
  helper.accessor("jobRole", {
    header: ({ column }) => (
      <CellViewerTable column={column} title="Job role" />
    ),
  }),
  helper.accessor("department", {
    header: ({ column }) => (
      <CellViewerTable column={column} title="Department" />
    ),
  }),
  helper.accessor("job", {
    header: ({ column }) => <CellViewerTable column={column} title="Job" />,
  }),
  helper.accessor("salary", {
    header: ({ column }) => <CellViewerTable column={column} title="Salary" />,
    cell: ({ getValue }) => getValue().toLocaleString(),
  }),
  helper.accessor("status", {
    header: ({ column }) => <CellViewerTable column={column} title="Status" />,
    cell: ({ getValue }) => {
      const status = getValue()
      return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>
    },
  }),
  helper.display({
    id: "actions",
    enableSorting: false,
    enableHiding: false,
    header: "",
    cell: ({ row }) => <EmployeeRowActions employee={row.original} />,
  }),
])
