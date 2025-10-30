import React, { forwardRef } from "react";
import { Textarea } from "@/components/ui/textarea";

interface CommonTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  placeholder?: string;
  readonly?: boolean;
}

const CommonTextarea = forwardRef<HTMLTextAreaElement, CommonTextareaProps>(
  ({ placeholder, readonly, className, ...rest }, ref) => {
    return (
      <Textarea
        ref={ref} // lets RHF control it
        placeholder={placeholder}
        readOnly={readonly}
        {...rest} //  passes onChange, name, value, etc. from register()
        className={`w-[336px] h-[80px] border border-gray-400 rounded-lg bg-white px-3 py-2 outline-none resize-none ${className || ""}`}
      />
    );
  }
);

CommonTextarea.displayName = "CommonTextarea";
export default CommonTextarea;
