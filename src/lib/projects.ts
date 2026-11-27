import { ProjectsInfo } from "./interfaces";
import projectsData from "@/content/projects.json"
import { getAssetPath } from "./constants";

export function getProjectsData(): ProjectsInfo[] {
    projectsData.forEach(p => {
        if (p.metadata.thumbnail) {
            p.metadata.thumbnail = getAssetPath(p.metadata.thumbnail);
        }
    });
    
    projectsData.sort((a, b) => {
        if (new Date(a.metadata.date) > new Date(b.metadata.date)) return -1
        else return 1;
    });
    
    return projectsData as ProjectsInfo[];
}
