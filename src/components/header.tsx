import {PrimaryButton} from "@/src/components/button";
import Link from "next/link";

export function SiteHeader() {
    return <header className={"flex px-4 py-2 bg-primary justify-between items-center w-screen"}>
        <Link href="/"><span className={"text-title"}>Math Space</span></Link>
        <PrimaryButton text="Hello"/>
    </header>
}