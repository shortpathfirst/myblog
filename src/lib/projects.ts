import { ProjectsInfo } from "./interfaces";
import projectsData from "@/content/projects.json"
import { getAssetPath } from "./constants";
import { resolveTags } from "./tags";

export function getProjectsData(): ProjectsInfo[] {
    const projects: ProjectsInfo[] = projectsData.map((p) => ({
        ...p,
        metadata: {
            ...p.metadata,
            thumbnail: p.metadata.thumbnail ? getAssetPath(p.metadata.thumbnail) : p.metadata.thumbnail,
            tags: resolveTags(p.metadata.tags, `project "${p.metadata.title}"`),
        },
    }));

    projects.sort((a, b) => {
        if (new Date(a.metadata.date) > new Date(b.metadata.date)) return -1
        else return 1;
    });

    return projects;
}
