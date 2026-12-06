export type TocNode = {
    title: string;
    href?: string;
    description?: string;
    children?: TocNode[];
};

export const tableOfContents: TocNode[] = [
    {
        title: "Матрицы",
        children: [
            {
                title: "Определение",
                href: "/pages/matrix/definition",
                description: "Основные понятия и обозначения",
            },
        ],
    },
];
