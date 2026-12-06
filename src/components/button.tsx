import {cn} from "@/src/lib/utils";
import {text} from "node:stream/consumers";

export function PrimaryButton(props: {
    onClick?: () => void,
    className?: string,
    text: string
}) {
    return <button className={
        cn("rounded-md bg-secondary hover:bg-secondary-light border-secondary-light px-4 py-2 border-2 transition-colors w-min h-min",
            props.className)
    }>
        {props.text}
    </button>
}
