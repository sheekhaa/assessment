import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import React from "react";

interface CommonDialogProps {
  trigger?: React.ReactNode;
  content?: React.ReactNode;
  description?: string;
  title?:string;
  className?: string;
  open?: boolean;
  onSave?: ()=>void;
  onCancel?: ()=>void ;
  onOpenChange?: (open: boolean) => void;
  showFooter?: boolean;
}
const CommonDialog:React.FC<CommonDialogProps> = ({
  trigger,
  content,
  title,
  description,  
  open, 
  onOpenChange, 
})=>{
  return(
    <>
    <Dialog open={open} onOpenChange={onOpenChange}> 
       {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}      

     <DialogContent className="  flex flex-col justify-start items-start w-[90vw] pc:max-w-[700px] laptop:max-w-[600px] p-[24px] rounded-lg max-tablet:max-w-[500px] max-mobile:w-[400px] max-mobile:p-[16px]  max-h-[90vh] overflow-y-auto " >
       {title && <DialogTitle className="mr-[auto] flex justify-start">{title}</DialogTitle>}
       {description && <DialogDescription className="mr-[auto] flex justify-start">{description}</DialogDescription>}
       <div className="w-full  max-h-[70vh] overflow-y-auto">{content}</div>   
       </DialogContent>
    </Dialog>
    </>
  )
}
export default CommonDialog;


// import { Dialog, DialogContent, DialogOverlay, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
// import React from "react";
// import CommonButton from "../button/commonButton";

// interface CommonDialogProps {
//   trigger?: React.ReactNode;
//   content?: React.ReactNode;
//   description?: string;
//   title?: string;
//   className?: string;
//   open?: boolean;
//   onSave?: () => void;
//   onCancel?: () => void;
//   onOpenChange?: (open: boolean) => void;
//   showFooter?: boolean;
// }

// const CommonDialog: React.FC<CommonDialogProps> = ({
//   trigger,
//   content,
//   title,
//   description,
//   open,
//   onSave,
//   onCancel,
//   onOpenChange,
//   showFooter = true,
// }) => {
//   return (
//     <Dialog open={open} onOpenChange={onOpenChange}>
//       {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}

//       {/* Overlay set to transparent */}
//       <DialogOverlay className="bg-transparent" />

//       <DialogContent className="w-[600px] bg-white rounded-lg p-6">
//         {title && <DialogTitle className="text-lg font-semibold mb-2">{title}</DialogTitle>}
//         {description && <DialogDescription className="mb-4">{description}</DialogDescription>}
//         {content}

//         {showFooter && (
//           <div className="flex gap-4 mt-6 justify-end">
//             <CommonButton onClick={onCancel}>Cancel</CommonButton>
//             <CommonButton onClick={onSave}>Save</CommonButton>
//           </div>
//         )}
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default CommonDialog;


