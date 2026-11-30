import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

// Homefills button system (Design.md §8): 10px radius, 1.5px Soft Black outline, hard offset
// shadow with the tactile press model. Coral is the only primary action colour.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-sm font-sans font-bold whitespace-nowrap select-none disabled:pointer-events-none disabled:border-line disabled:bg-disabled disabled:text-subtle [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "edge-ui bg-coral uppercase tracking-[0.03em] text-ink press hover:bg-coral-hover active:bg-coral-pressed",
        secondary: "edge-ui bg-white uppercase tracking-[0.03em] text-ink press",
        promo: "edge-ui bg-sun uppercase tracking-[0.03em] text-ink press",
        onDark: "border-[1.5px] border-cream bg-cream uppercase tracking-[0.03em] text-ink press-on-dark",
        // Icon buttons in bars and dialogs: no outline, a soft coral wash on hover.
        ghost: "text-ink transition-colors duration-120 hover:bg-coral-soft",
        link: "h-auto px-0 text-ink underline decoration-coral decoration-2 underline-offset-4 transition-[text-decoration-thickness] hover:decoration-[3px]",
      },
      size: {
        default: "h-11 px-5 text-[0.9375rem]",
        sm: "h-9 px-3.5 text-sm",
        lg: "h-13 px-7 text-base",
        icon: "size-11",
        "icon-sm": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
