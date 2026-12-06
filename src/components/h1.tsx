import {ReactNode} from "react";

export function H1({ children } : {children: ReactNode}) {
    return <h1 className={"font-bold text-h1 mb-4"}>{children}</h1>
}