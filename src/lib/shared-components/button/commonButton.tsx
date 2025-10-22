import { Button } from "@/components/ui/button";
import React from "react";

interface CommonButtonProps {
  color?: string;
  icon?: React.ReactNode;
  title?: string;
  className?: string;
  onClick?:()=>void;  
  children?: React.ReactNode;
}

const CommonButton:React.FC<CommonButtonProps> = ({
  color,
  icon,
  title,
  className,
  onClick,
  children
})=>{
  return(
    <>
    <Button color={color} onClick={onClick} className={className}>
      {icon }
      {title}
      {children}
    </Button>
   
    </>
  )
}
export default CommonButton;