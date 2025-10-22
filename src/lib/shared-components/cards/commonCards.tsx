import React from "react"; 
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface CommonCardsProps {
  title?: string;
  description?: string | React.ReactElement;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string; //card wrapper classname
  titleClassName?: string; //title classname
  descriptionClassName?: string; //description classname 
}

const CommonCards:React.FC<CommonCardsProps> = ({
  title,
  description,
  children,
  footer,
  className,
  titleClassName,
  descriptionClassName,
})=>{
  return(
    <>
    <Card className={className}>
      <CardHeader>
      <CardTitle className={titleClassName}>{title}</CardTitle>
      {description && <CardDescription className={descriptionClassName}>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
    </>
  )
}
export default CommonCards;