import React from "react";
interface CommonLabelProps {
  label: string;
  className?: string;
}

const CommonLabel:React.FC<CommonLabelProps> = ({label})=>{
  return(
    <label className="text-[16px] font-[400] ">{label}</label>
  )
}
export default CommonLabel;