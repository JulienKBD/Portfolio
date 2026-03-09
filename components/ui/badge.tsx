import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default:
          'bg-cyber-cyan/10 text-cyber-cyan border border-cyber-cyan/20',
        secondary:
          'bg-surface-light text-text-secondary border border-border',
        purple:
          'bg-cyber-purple/10 text-cyber-purple border border-cyber-purple/20',
        green:
          'bg-cyber-green/10 text-cyber-green border border-cyber-green/20',
        blue:
          'bg-cyber-blue/10 text-cyber-blue border border-cyber-blue/20',
        outline: 'border border-border text-text-secondary',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
