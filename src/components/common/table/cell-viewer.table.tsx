import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  EyeOffIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface ICellViewerTableColumn {
  getCanSort: () => boolean
  getIsSorted: () => false | "asc" | "desc"
  toggleSorting: (desc?: boolean, isMulti?: boolean) => void
  toggleVisibility: (value?: boolean) => void
}

interface ICellViewerTableProps {
  column: ICellViewerTableColumn
  title: string
}

/** Column header with a dropdown to sort (asc/desc) or hide the column. */
export function CellViewerTable({ column, title }: ICellViewerTableProps) {
  const sortDirection = column.getIsSorted()

  if (!column.getCanSort()) {
    return <div className="text-xs capitalize">{title}</div>
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="xs"
            className="-ml-3 data-[state=open]:bg-accent"
          >
            <div className="text-xs uppercase">{title}</div>
            <div className="ml-2 border-l border-muted-foreground/20 pl-2">
              {sortDirection === "desc" ? (
                <ArrowDownIcon className="text-primary" />
              ) : sortDirection === "asc" ? (
                <ArrowUpIcon className="text-primary" />
              ) : (
                <ArrowUpDownIcon className="opacity-30" />
              )}
            </div>
          </Button>
        }
      />

      <DropdownMenuContent align="start">
        <DropdownMenuItem onClick={() => column.toggleSorting(false)}>
          <ArrowUpIcon />
          Asc
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => column.toggleSorting(true)}>
          <ArrowDownIcon />
          Desc
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => column.toggleVisibility(false)}>
          <EyeOffIcon />
          Hide
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
