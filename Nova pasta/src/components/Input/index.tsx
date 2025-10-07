import { Input } from "./style";

interface InputProps{
    id:string;
    type:string;
    placeholder?:string

}

export const InputComponent = ({id,type,placeholder}:InputProps) => {
  return (
    <div>
        <Input type={type} id={id} placeholder={placeholder} />
    </div>
  )
}
