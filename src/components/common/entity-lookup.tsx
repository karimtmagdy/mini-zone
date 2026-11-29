import type { ComponentProps } from "react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Search, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { CardForm } from "./card-form"
import { RefreshTableData } from "./refresh-table-data"

export function EntityLookup({
  className,
  ...props
}: ComponentProps<"form">) {
  return (
    <CardForm as="form" className={cn("flex-row", className)} {...props}>
      <InputGroup className="h-7 w-full">
        <InputGroupInput placeholder="Search by name" />
        <InputGroupAddon align="inline-start">
          <InputGroupButton>
            <Search size={20} />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Clear"
            size="icon-xs"
            //   onClick={() => column?.setFilterValue("")}
          >
            <X size={20} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <RefreshTableData />
    </CardForm>
  )
}
