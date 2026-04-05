"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/shared/utils/utils"

export const Slider = ({
  className,
  value,
  min = 0,
  max = 100,
  dir = "ltr",
  ...props
}: any) => {
  const actualValue = React.useMemo(() => {
    if (value !== undefined) return Array.isArray(value) ? value : [value];
    return [0];
  }, [value]);

  return (
    <SliderPrimitive.Root
      className={cn("relative flex w-full touch-none select-none items-center", className)}
      value={actualValue}
      min={min}
      max={max}
      dir={dir}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none">
        <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-zinc-800">
          <SliderPrimitive.Indicator className="absolute h-full bg-emerald-500" />
        </SliderPrimitive.Track>
        {actualValue.map((_: any, index: number) => (
          <SliderPrimitive.Thumb
            key={index}
            className="block h-4 w-4 rounded-full border-2 border-emerald-500 bg-zinc-950 ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-110 cursor-grab active:cursor-grabbing"
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}
