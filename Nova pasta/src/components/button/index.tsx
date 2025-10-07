import type React from "react";
import { Button } from "./style";



interface ButtonProps{
    children:React.ReactNode
    type?: "submit" | "button";
    size?: "small" | "medium" | "big";
    model?: "primary" | "secondary";
} 

export const ButtonComponent = ({children,type,size,model='primary'}:ButtonProps) => {
  return (
    <div>
        <Button size={size} model={model} type={type}>{children}</Button>
    </div>
  )
}
