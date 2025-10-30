// import React from "react";

// interface CommonInputProps {
//   label?: string;
//   type?: "text" | "password" | "email" | "number" | "tel" | "url";
//   placeholder: string;
//   value?: string | number;
//   onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
//   icons?: React.ReactNode;
//   disabled?: boolean;
//   required?: boolean;
//   className?: string;
//   readonly?: boolean;
// }

// const CommonInput: React.FC<CommonInputProps> = ({
//   label,
//   type = "text",
//   placeholder,
//   value,
//   onChange,
//   icons,
//   disabled,
//   required,  
//   className,
//   readonly,
// }) => {
//   return (
//     <div className="flex flex-col gap-1">
//       {label && <label className="text-sm font-medium">{label}</label>}

//       {/* Input wrapper */}
//       <div
//         className={`flex items-center gap-1 w-[336px] h-[40px] border border-gray-400 rounded-lg bg-white px-3 ${className || ""}`}
//       >
//         {icons && <span className="flex items-center pr-1">{icons}</span>}
//         <input
//           type={type}
//           placeholder={placeholder}
//           value={value}
//           onChange={onChange}
//           disabled={disabled}
//           required={required}
//           className="flex-1 outline-none  bg-transparent"
//           readOnly={readonly}
//         />
//       </div>
//     </div>
//   );
// };

// export default CommonInput;



import React, { forwardRef } from "react";

interface CommonInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icons?: React.ReactNode;
  className?: string;
}

const CommonInput = forwardRef<HTMLInputElement, CommonInputProps>(
  ({ label, type = "text", placeholder, icons, disabled, required, className, ...rest }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && <label className="text-sm font-medium">{label}</label>}

        <div
          className={`flex items-center gap-1 w-[336px] h-[40px] border border-gray-400 rounded-lg bg-white px-3 max-mobile:w-full ${className || ""}`}
        >
          {icons && <span className="flex items-center pr-1">{icons}</span>}
          <input
            ref={ref}                 // give RHF access to input
            type={type}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            {...rest}                 //  includes onChange, name, value, etc. from register()
            className="flex-1 outline-none bg-transparent"
          />
        </div>
      </div>
    );
  }
);

CommonInput.displayName = "CommonInput";

export default CommonInput;
