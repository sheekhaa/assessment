import { Button } from "@/components/ui/button";
import React from "react";

interface CommonButtonProps {
  color?: string;
  icon?: React.ReactNode;
  title?: string;
  className?: string;
  type?: "submit" | "reset" | "button";
  onClick?:()=>void;  
  children?: React.ReactNode;
  disabled?: boolean;
}

const CommonButton:React.FC<CommonButtonProps> = ({
  color,
  icon,
  title,
  className,
  type = "submit",
  onClick,
  children,
  disabled 
})=>{
  return(
    <>
    <Button type={type} color={color} onClick={onClick} className={className} disabled={disabled}>
      {icon }
      {title}

      {children}
    </Button>
   
    </>
  )
}
export default CommonButton;