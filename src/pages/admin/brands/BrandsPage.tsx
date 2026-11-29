import { useState } from "react"
import type { PaginationState } from "@tanstack/react-table"
import { ChevronDown, Download, LayoutGrid, SlidersHorizontal } from "lucide-react"

import { Dialog, DialogContent } from "@/components/ui/dialog"
import { usePermission } from "@/features/auth/hooks/use-permission"
import { CreateBrandForm } from "@/features/brand/components/create-brand-form"
import { BrandsTable } from "@/features/brand/components/brands-table"
import { useBrands } from "@/features/brand/hooks/use-brands"
import { HeadDialog, WindowTrigger } from "@/components/common/dialog-actions"
import { EntityLookup } from "@/components/common/entity-lookup"
import { FilterTableTabs } from "@/components/common/filter-table-tabs"
import { ResetTableData } from "@/components/common/reset-table-data"
import { Button } from "@/components/ui/button"
import {
  BannerAction,
  BannerCardInfo,
  BannerDescription,
  BannerMain,
  BannerRow,
  BannerTitle,
} from "@/components/ui/banner-card"

export function BrandsPage() {
  const { can } = usePermission()
  const canRead = can("brand:read")
  const canCreate = can("brand:create")

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20,
  })

  const { data, isLoading, isError, refetch } = useBrands({
    page: pagination.pageIndex + 1,
    limit: pagination.pageSize,
  })

  return (
    <main className="space-y-6 p-4">
      <BannerMain>
        {/* Row 1: Title + description | Reset + Add brand */}
        <BannerRow align="end">
          <BannerCardInfo>
            <BannerTitle>Brands</BannerTitle>
            <BannerDescription>
              Manage brand partners linked to your product catalog.
            </BannerDescription>
          </BannerCardInfo>
          <BannerAction align="end">
            <ResetTableData />
            {canCreate && (
              <Dialog>
                <WindowTrigger>Add brand</WindowTrigger>
                <DialogContent>
                  <HeadDialog
                    title="Add Brand"
                    describe="Fill in the form to add a new brand."
                  />
                  <CreateBrandForm
                    onCreated={() => {
                      setPagination((prev) => ({ ...prev, pageIndex: 0 }))
                      void refetch()
                    }}
                  />
                </DialogContent>
              </Dialog>
            )}
          </BannerAction>
        </BannerRow>

        {/* Row 2: Search input (grows) | refresh */}
        <BannerRow align="center">
          <EntityLookup className="flex-1 max-w-none" />
        </BannerRow>

        {/* Row 3: Filter tabs | Export */}
        <BannerRow align="center">
          <FilterTableTabs />
          <BannerAction align="end">
            <Button variant="secondary" size="sm">
              <Download /> Export
            </Button>
          </BannerAction>
        </BannerRow>

        {/* Row 4: Sort & Filter + View (right-aligned) */}
        <BannerRow align="center">
          <div />
          <BannerAction align="end">
            <Button variant="outline" size="sm">
              <SlidersHorizontal /> Sort & Filter
            </Button>
            <Button variant="outline" size="sm">
              <LayoutGrid /> View <ChevronDown />
            </Button>
          </BannerAction>
        </BannerRow>
      </BannerMain>
      {canRead ? (
        <BrandsTable
          data={data?.list ?? []}
          total={data?.total ?? 0}
          pagination={pagination}
          onPaginationChange={setPagination}
          isLoading={isLoading}
          isError={isError}
        />
      ) : (
        <div className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
          <p>
            You need <code>brand:read</code> to view brands.
          </p>
        </div>
      )}
    </main>
  )
}
