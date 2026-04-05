"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/shared/utils/utils"

const SliderComponent = ({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: any) => {
  const actualValue = React.useMemo(() => {
    if (value !== undefined) return Array.isArray(value) ? value : [value];
    if (defaultValue !== undefined) return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    return [0];
  }, [value, defaultValue]);

  return (
    <SliderPrimitive.Root
      className={cn("relative flex w-full touch-none select-none items-center", className)}
      defaultValue={defaultValue}
      value={actualValue}
      min={min}
      max={max}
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

const Slider = dynamic(() => Promise.resolve(SliderComponent), {
  ssr: false
})

export { Slider }
