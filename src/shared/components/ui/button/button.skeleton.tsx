import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { ComponentProps } from "react"

import { Skeleton } from "../skeleton"
import { buttonVariants } from "./button"

type ButtonSizes = VariantProps<typeof buttonVariants>["size"]
type Props = {
  size?: ButtonSizes
} & ComponentProps<typeof Skeleton>

export const ButtonSkeleton = ({ className, size, ...props }: Props) => {
  return (
    <Skeleton
      className={cn(buttonVariants({ size, className }))}
      {...props}
    />
  )
}
