import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";

interface CommonTabsProps{
  defaultValue?: string, //which tab isactive default
  tabs?: string[], //list of tab name
  className?: string,
  onChange?: (value: string)=>void; //funcn call when tab changes 
  activeTab?: string,//controlled tab value (if parent wants to manage which tab is active)
  
}

const CommonTabs:React.FC<CommonTabsProps> = ({
  defaultValue,
  tabs,  
  className,
  onChange,
  activeTab,
}) => {
  return (
 <>
 <Tabs
 defaultValue={defaultValue}
 value={activeTab}
 className={className}
 onValueChange={onChange}>
  <TabsList className="bg-[#0000003B] h-[45px] w-[199px] flex justify-between items-center">
    
  {tabs?.map((tab)=>(
    <TabsTrigger
    key={tab}
    value={tab}
    disabled = {tab==="Month" || tab==="Year"}
    className="flex items-center justify-center gap-[10px] rounded-md data-[state=active]:bg-white w-[57px] h-[37px] cursor-pointer font-medium transition-none">
    {tab}</TabsTrigger>
  ))}
  </TabsList>
  {tabs?.map((tab)=>(
    <TabsContent key={tab} value={tab}></TabsContent>
  ))}
 </Tabs>
 </>
  )
}
export default CommonTabs