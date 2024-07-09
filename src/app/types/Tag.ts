export type Tag = {
    id: string;
    text: string;
};

export function newTag(text = ""): Tag {
    return {
        id: text,
        text: text,
    };
}
