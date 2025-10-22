import { Textarea } from "@/components/ui/textarea";
import React from "react";

interface CommonTextareaProps {
  placeholder?: string;
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  readonly?: boolean;

}

const CommonTextarea: React.FC<CommonTextareaProps> = ({placeholder, value, onChange, readonly})=>{
  return(
    <>
    <Textarea className=" w-[336px] h-[40px] border border-gray-400 rounded-lg bg-white px-3" placeholder={placeholder} value={value} onChange={onChange} readOnly={readonly}></Textarea>
    </>
  )
} 
export default CommonTextarea;