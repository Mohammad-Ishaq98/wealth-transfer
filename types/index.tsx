import { MouseEventHandler, ReactNode } from "react";



export interface CustomButtonProps {
  title: string;
  containerStyles?: string;
  handleClick?: MouseEventHandler<HTMLButtonElement>;
  btnType? : "button" | "submit";
  children? : ReactNode;
}
