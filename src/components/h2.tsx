import {ReactNode} from "react";

export function H2({ children } : {children: ReactNode}) {
    return <h2 className={"font-bold text-h2 mb-2"}>{children}</h2>
}
