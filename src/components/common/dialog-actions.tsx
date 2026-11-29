import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import {
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function HeadDialog({
  title,
  describe,
}: {
  title: string
  describe: string
}) {
  return (
    <DialogHeader>
      <DialogTitle>{title}</DialogTitle>
      <DialogDescription>{describe}</DialogDescription>
    </DialogHeader>
  )
}

export function WindowTrigger({ children }: { children: ReactNode }) {
  return (
    <DialogTrigger render={<Button variant="outline" size="sm">{children}</Button>} />
  )
}
