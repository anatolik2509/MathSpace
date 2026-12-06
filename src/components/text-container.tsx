import {ReactNode} from "react";

export function TextContainer({ children } : {children: ReactNode}) {
    return <div className={"flex flex-col content-center border-x-2 border-b-2 md:w-4/5 p-8 border-border"}>
        {children}
    </div>
}