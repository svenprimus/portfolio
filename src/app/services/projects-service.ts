import { Service } from '@angular/core';
import { IProject } from '../interfaces/iproject';
import projects from '../data/projects-db.json';

@Service()
/** Provides project records and navigation keys from the project data set. */
export class ProjectsService {
    private projects = projects;

    /**
     * Finds a project by its route key.
     * @param key Project key to look up, if available.
     * @returns The matching project, or undefined when no key matches.
     */
    getProject(key: string | undefined): IProject | undefined {
        return key ? this.projects.find((project) => project.key === key) : undefined;
    }

    /**
     * Finds the key of the project after the given project.
     * @param keyCurrent Key of the current project, if available.
     * @returns The next project key, or undefined when none exists.
     */
    getNextProjectUrl(keyCurrent: string | undefined): string | undefined {
        const idx = keyCurrent ? this.projects.findIndex((project) => project.key === keyCurrent) : -1;
        return idx >= 0 ? this.projects.at(idx + 1)?.key : undefined;
    }

    /**
     * Finds the key of the project before the given project.
     * @param keyCurrent Key of the current project, if available.
     * @returns The previous project key, or undefined when none exists.
     */
    getPrevProjectUrl(keyCurrent: string | undefined): string | undefined {
        const idx = keyCurrent ? this.projects.findIndex((project) => project.key === keyCurrent) : -1;
        return idx > 0 ? this.projects.at(idx - 1)?.key : undefined;
    }
}
