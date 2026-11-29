import type {
  PaginationState,
  RowData,
  Table_Core,
  Table_RowPagination,
  Table_RowSelection,
  TableFeatures,
} from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react"

export function PaginationTable<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  pagination,
  total,
  table,
}: {
  pagination: PaginationState
  total: number
  table: Table_Core<TFeatures, TData> &
    Table_RowPagination<TFeatures, TData> &
    Partial<Table_RowSelection<TFeatures, TData>>
}) {
  const rows = table.getRowModel().rows
  const selectedCount = table.getSelectedRowIds?.().length ?? 0

  return (
    <div className="flex flex-col gap-2 items-center @md:flex-row @md:justify-between">
      <div className="flex gap-2">
        <p className="text-sm text-muted-foreground">
          Page {pagination.pageIndex + 1} of {Math.max(table.getPageCount(), 1)}{" "}
          · {total} total
        </p>
        {selectedCount > 0 && (
          <p className="text-sm text-muted-foreground">
            {selectedCount} of {rows.length} row(s) selected.
          </p>
        )}
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="icon-xs"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.firstPage()}
        >
          <ChevronsLeft />
        </Button>
        <Button
          variant="outline"
          size="icon-xs"
          disabled={!table.getCanPreviousPage()}
          onClick={() => table.previousPage()}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon-xs"
          disabled={!table.getCanNextPage()}
          onClick={() => table.nextPage()}
        >
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          size="icon-xs"
          disabled={!table.getCanLastPage()}
          onClick={() => table.lastPage()}
        >
          <ChevronsRight />
        </Button>
      </div>
    </div>
  )
}
