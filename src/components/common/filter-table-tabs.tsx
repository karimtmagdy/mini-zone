import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function FilterTableTabs() {
  return (
    <Tabs defaultValue="all">
      <TabsList className="h-7! bg-background">
        <TabsTrigger value="all">All</TabsTrigger>
        <TabsTrigger value="active">Active</TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
