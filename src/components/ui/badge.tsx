import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Status chips: give every status a colour, an icon and words, so colour is
// never the only signal. Category labels (role, department) need no icon.
const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-sm border border-transparent px-2 py-1 text-xs font-medium whitespace-nowrap has-data-[icon=inline-start]:pl-1.5 [&>svg]:pointer-events-none [&>svg]:size-3.5!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-soft-neutral text-soft-neutral-foreground",
        success: "bg-soft-success text-soft-success-foreground",
        warning: "bg-soft-warning text-soft-warning-foreground",
        destructive: "bg-soft-error text-soft-error-foreground",
        info: "bg-soft-info text-soft-info-foreground",
        primary: "bg-soft-primary text-soft-primary-foreground",
        outline: "border-border text-foreground",
        // Unread and overdue counts.
        count: "min-w-5 rounded-full bg-danger px-1.5 py-0.5 font-bold text-danger-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">({ className: cn(badgeVariants({ variant }), className) }, props),
    render,
    state: { slot: "badge", variant },
  });
}

export { Badge, badgeVariants };
