import type { ComponentProps } from "react"

import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "cn"

const bannerRowVariants = cva(
  "flex w-full min-w-0 flex-col items-stretch gap-3 @3xl:flex-row @3xl:justify-between",
  {
    variants: {
      align: {
        start: "@3xl:items-start",
        center: "@3xl:items-center",
        end: "@3xl:items-end",
      },
    },
    defaultVariants: {
      align: "start",
    },
  }
)

const bannerActionVariants = cva("flex min-w-0 flex-wrap gap-2", {
  variants: {
    flex: {
      row: "flex-row",
      col: "flex-col",
    },
    align: {
      start: "justify-start",
      end: "justify-end",
    },
  },
  defaultVariants: {
    flex: "row",
    align: "start",
  },
})

/**
 * Root banner container. Creates a container-query context, so every row
 * below adapts to the banner's own width instead of the viewport.
 */
export function BannerMain({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("@container flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

/** Responsive row: stacked on narrow containers, split into two on wide ones. */
export function BannerRow({
  className,
  align,
  ...props
}: Omit<ComponentProps<"div">, "align"> &
  VariantProps<typeof bannerRowVariants>) {
  return (
    <div className={cn(bannerRowVariants({ align }), className)} {...props} />
  )
}

/** Text block (title + description) inside a row. */
export function BannerCardInfo({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)} {...props} />
  )
}

export function BannerTitle({ className, ...props }: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("text-xl font-medium @3xl:text-2xl", className)}
      {...props}
    />
  )
}

export function BannerDescription({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props} />
  )
}

/** Action cluster. */
export function BannerAction({
  className,
  flex,
  align,
  ...props
}: Omit<ComponentProps<"div">, "align"> &
  VariantProps<typeof bannerActionVariants>) {
  return (
    <div
      className={cn(bannerActionVariants({ flex, align }), className)}
      {...props}
    />
  )
}
