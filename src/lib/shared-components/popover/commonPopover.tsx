import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import React from "react";

interface CommonPopoverProps {
  trigger?: React.ReactNode;
  content?: React.ReactNode;
  className?: string;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "end" | "center";


}

const CommonPopover: React.FC<CommonPopoverProps> = ({
  trigger,
  content,
  className,
  side = "bottom",
  align = "center",
})=> {
  return(
    <>
    <Popover>
      <PopoverTrigger >{trigger}</PopoverTrigger>
      <PopoverContent className={className} side={side} align={align}>{content}</PopoverContent>
    </Popover>
    </>
  )
}
export default CommonPopover;