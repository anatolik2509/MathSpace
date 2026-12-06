import Link from "next/link";
import {H2} from "@/src/components/h2";
import {cn} from "@/src/lib/utils";
import type {TocNode} from "@/src/lib/contents";

export function TableOfContents({ nodes, className } : {
    nodes: TocNode[],
    className?: string
}) {
    return <nav className={cn("flex flex-col gap-8", className)} aria-label="Оглавление">
        {nodes.map((node) => (
            <section key={node.title}>
                <H2>
                    {node.href
                        ? <Link href={node.href}
                                className="transition-colors hover:text-secondary-light">{node.title}</Link>
                        : node.title}
                </H2>
                <TocList nodes={node.children}/>
            </section>
        ))}
    </nav>
}

function TocList({ nodes } : { nodes?: TocNode[] }) {
    if (!nodes || nodes.length === 0) {
        return null;
    }
    return <ul>
        {nodes.map((node) => (
            <TocItem key={node.href ?? node.title} node={node}/>
        ))}
    </ul>
}

function TocItem({ node, nested = false } : {
    node: TocNode,
    nested?: boolean
}) {
    return <li className={nested ? "py-1" : "border-t border-border last:border-b"}>
        <TocEntry node={node} nested={nested}/>
        {node.children && node.children.length > 0 && (
            <ul className={cn("border-l-2 border-border pl-4", !nested && "ml-2 mb-3")}>
                {node.children.map((child) => (
                    <TocItem key={child.href ?? child.title} node={child} nested/>
                ))}
            </ul>
        )}
    </li>
}

function TocEntry({ node, nested } : {
    node: TocNode,
    nested: boolean
}) {
    const content = <>
        <span className={cn("transition-colors",
            node.href ? "group-hover:text-secondary-light" : "font-medium")}>
            {node.title}
        </span>
        {node.description &&
            <span className="text-sm text-white/60">{node.description}</span>}
    </>;

    const rowClass = cn("flex flex-col gap-1", nested ? "py-1" : "px-2 py-3");

    if (node.href) {
        return <Link href={node.href}
                     className={cn(rowClass, !nested && "group transition-colors hover:bg-primary-light")}>
            {content}
        </Link>;
    }
    return <div className={rowClass}>{content}</div>;
}
