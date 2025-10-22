// import React from "react";
// import {motion} from "framer-motion";
// import { PanelTop, Settings, UsersRound } from "lucide-react";

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }
// const Sidebar: React.FC<SidebarProps> = ({isOpen, onClose})=>{
//   return(
//     <>
//     {/* background overlay for mobile */}
//           {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/40 z-30 lg:hidden"
//           onClick={onClose}
//         ></div>
//       )}
//       {/* sidebar */}
//             <motion.aside
//         initial={{ x: -230 }}
//         animate={{ x: isOpen ? 0 : -230 }}
//         transition={{ duration: 0.35, ease: "easeInOut" }}
//         className="fixed top-0 left-0 h-full w-[230px] bg-white border-r border-gray-300 shadow-sm z-40 flex flex-col items-center pt-6"
//       >
//         {/* Logo */}
//         <div className="text-xl font-semibold mb-8">Logo</div>

//         {/* Menu icons */}
//         <div className="flex flex-col gap-6">
//           <button className="flex items-center gap-3 text-gray-700 hover:text-black transition">
//             <PanelTop className="w-5 h-5" />
//             <span className="text-sm font-medium">Dashboard</span>
//           </button>

//           <button className="flex items-center gap-3 text-gray-700 hover:text-black transition">
//             <UsersRound className="w-5 h-5" />
//             <span className="text-sm font-medium">Users</span>
//           </button>

//           <button className="flex items-center gap-3 text-gray-700 hover:text-black transition">
//             <Settings className="w-5 h-5" />
//             <span className="text-sm font-medium">Settings</span>
//           </button>
//         </div>
//       </motion.aside>

//     </>
//   )
// }
// export default Sidebar;

import React from "react";
import { motion } from "framer-motion";
import { PanelTop, Settings, UsersRound } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar with same UI using <aside> */}
      <motion.aside
        initial={{ x: -80 }}
        animate={{ x: isOpen ? 0 : -80 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 h-full z-30"
      >
        <aside className="w-[55px] h-full bg-white flex flex-col justify-between items-center shadow-md">
          {/* top icons */}
          <div className="flex flex-col gap-[32px] py-[32px]">
            <PanelTop className="w-[45px] h-[45px] text-black hover:text-[#FAFAFA] hover:bg-[#071487] rounded-full p-2 cursor-pointer" />
            <UsersRound className="w-[45px] h-[45px] p-2 opacity-50" />
          </div>

          {/* bottom icon */}
          <div className="py-[32px]">
            <Settings className="w-[45px] h-[45px] p-[8px] opacity-50" />
          </div>
        </aside>
      </motion.aside>
    </>
  );
};

export default Sidebar;



        // <aside className="w-[55px] bg-white flex flex-col justify-between items-center "> 
        //   {/* top icon */}
        //   <div className="flex flex-col gap-[32px] py-[32px]">
        //   <PanelTop className="w-[45px] h-[45px] text-black hover:text-[#FAFAFA] hover:bg-[#071487] rounded-full p-2 cursor-pointer"/>
        //   <UsersRound className="w-[45px] h-[45px] p-2 opacity-50"/> 
        //   </div>
        //   {/* bottom icon */}
        //   <div className="py-[32px]">
        //     <Settings className="w-[45px] h-[45px] p-[8px] opacity-50"/>
        //   </div>
        // </aside> 