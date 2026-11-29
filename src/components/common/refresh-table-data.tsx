import { RefreshCcw } from "lucide-react"
import { Button } from "../ui/button"

export function RefreshTableData() {
  return (
    <Button variant="outline" size="icon-sm">
      <RefreshCcw size={20} />
    </Button>
  )
}
