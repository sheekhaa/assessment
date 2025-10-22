import React from "react";
import { Progress } from "@/components/ui/progress";

interface CommonProgressProps {
  value?: number,
  className?: string
}
const CommonProgress:React.FC<CommonProgressProps> = ({
  value,
   className
  })=>{
  return(
   <>
   <Progress value={value}
   className={`${className} [&>div]:bg-[#071487]`}/>
   </>
  )
}
export default CommonProgress;