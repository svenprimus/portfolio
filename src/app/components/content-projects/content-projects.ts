import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DarkService } from '../../services/dark-service';
import { HeaderService } from '../../services/header-service';
import { ProjectDetails } from './project-details/project-details';
import { ProjectsService } from '../../services/projects-service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
    imports: [RouterLink, ProjectDetails, TranslatePipe],
    selector: 'app-content-projects',
    styleUrl: './content-projects.scss',
    templateUrl: './content-projects.html',
})
/** Displays the project selected by the current route parameter. */
export class ContentProjects {
    /** Controls the page-wide dark theme. */
    darkService = inject(DarkService);
    /** Controls the header's visibility and positioning. */
    headerService = inject(HeaderService);
    private route = inject(ActivatedRoute);
    /** Route key for the currently selected project. */
    projectStr: string | undefined = undefined;
    /** Route key for the next project, when one exists. */
    projectNextStr = signal<string | undefined>(undefined);
    /** Route key for the previous project, when one exists. */
    projectPrevStr = signal<string | undefined>(undefined);
    /** Provides project data and adjacent project keys. */
    projects = inject(ProjectsService);

    /** Tracks route changes and updates the adjacent project links. */
    constructor() {
        this.route.paramMap.subscribe((params) => {
            this.projectStr = params.get('name') ?? undefined;
            if (this.projectStr) {
                this.projectNextStr.set(this.projects.getNextProjectUrl(this.projectStr));
                this.projectPrevStr.set(this.projects.getPrevProjectUrl(this.projectStr));
            }
        });
    }

    /** Applies the theme and header settings for a project detail page. */
    ngOnInit() {
        this.darkService.setDarkRequired(true);
        this.headerService.showSocialsOnDesktop(false);
        this.headerService.setFixed(false);
    }
}
