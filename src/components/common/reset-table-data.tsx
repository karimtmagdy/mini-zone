import { X } from "lucide-react"
import { Button } from "../ui/button"

export function ResetTableData() {
  return (
    <Button variant="ghost" size="sm">
      Reset <X size={20} />
    </Button>
  )
}
