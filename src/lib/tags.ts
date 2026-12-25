import tagsDictionary from "@/content/tags.json";
import { Tag } from "./interfaces";

export type TagKey = keyof typeof tagsDictionary;

const tagsMap: Record<string, Tag> = tagsDictionary;

export function getTag(tagName: string, context?: string): Tag {
    if (!Object.prototype.hasOwnProperty.call(tagsMap, tagName)) {
        const location = context ? ` in ${context}` : "";
        throw new Error(
            `Unknown tag "${tagName}"${location}. Please add it to src/content/tags.json.`
        );
    }

    return tagsMap[tagName];
}

export function resolveTags(tagNames: string[] = [], context?: string): Tag[] {
    return tagNames.map((tagName) => getTag(tagName, context));
}
