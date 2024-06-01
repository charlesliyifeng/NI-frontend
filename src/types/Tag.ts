export type Tag = {
    id: string;
    text: string;
};

export function newTag(text = ""): Tag {
    const tag: Tag = {
        id: text,
        text: text,
    };

    return tag;
}
