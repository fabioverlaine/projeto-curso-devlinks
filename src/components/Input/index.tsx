import type { InputHTMLAttributes } from "react";


type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps) {
    return(
        <input
            className="bg-white border-0 outline-0 h-9 px-2 mb-3 rounded-md"
            {...props}
        />
    );
}