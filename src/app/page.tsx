import {TextContainer} from "@/src/components/text-container";
import {H1} from "@/src/components/h1";
import {TableOfContents} from "@/src/components/table-of-contents";
import {tableOfContents} from "@/src/lib/contents";

export default function Home() {
    return <TextContainer>
        <H1>Оглавление</H1>
        <TableOfContents nodes={tableOfContents}/>
    </TextContainer>
}
