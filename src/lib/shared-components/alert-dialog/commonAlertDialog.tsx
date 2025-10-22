import { AlertDialog, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertDialogContent, AlertDialogDescription } from "@/components/ui/alert-dialog";

import React from "react";

interface CommonAlertDialogProps{
  trigger?: React.ReactNode;
  title?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  description?: string;
  className?: string;
  children?: React.ReactNode; //to accept buttons from mainpage
  
}

const CommonAlertDialog:React.FC<CommonAlertDialogProps> = ({
  trigger,
  title,
  open,
  onOpenChange,
  description,
  className,
  children,
}) => {
  return(
    <>
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className={className}>     
      <AlertDialogHeader>
        <AlertDialogTitle>{title}</AlertDialogTitle>
        <AlertDialogDescription>{description}</AlertDialogDescription>        
      </AlertDialogHeader>
      
      {/* button or any other component passed from mainpage */}
      <div className="flex justify-end mt-[20px] gap-[10px]">
      {children}      
      </div>
      </AlertDialogContent>

    </AlertDialog>
    </>
  )
}
export default CommonAlertDialog;