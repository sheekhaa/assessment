import { useTheme } from "next-themes";
import React from "react";
import { toast, Toaster } from "sonner";

interface CommonToastProps { 
  type?: "success" | "error" | "info" | "warning";
  title?: string;
  description?: string;
  position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
  duration?: number;
  className?: string;
  showTime?: boolean;
  //  className="toaster group"
}

const CommonToast:React.FC<CommonToastProps> = ({
  position = "bottom-right",
  // duration = 3000, 
})=> {
  const {theme = "system"} = useTheme()

  return(
    <Toaster 
    theme={theme as "system" | "light" | "dark"}
    position={position}
    // duration={duration}
    className="toaster group "
    ></Toaster>
  )
}  

export const ShowToast = ({
  type = "success",
  title,  
  description,
  showTime = true,
} : {
  type?: "success" | "error" | "info" | "warning";
  title?: string;
  description?: string;
  showTime?: boolean;
})=> {
  const timestamp = showTime ? new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"}) : ""

  toast[type](
    <div className="space-y-1 ">
      {title && <div className="text-lg font-bold">{title}</div>}
      {description && <div className="text-[24px] text-black dark:text-white">{description}</div>}
      {showTime && <div className="text-[24px] text-black dark:text-white">{timestamp}</div>}
    </div>
  )
}
export default CommonToast;