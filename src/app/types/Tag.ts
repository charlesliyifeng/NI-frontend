export type Tag = {
    id: number;
    name: string;
    description: string;
    count: number;
};

export function newTag(name = "", description = ""): Tag {
    const tag: Tag = {
        id: -1,
        name: name,
        description: description,
        count: 0,
    };

    return tag;
}
