import { Routes } from '@angular/router';
import { SdlcDashboardComponent } from './pages/dashboard/dashboard.component';
import { SdlcProjectListComponent } from './pages/projects/list/project-list.component';
import { SdlcProjectDetailComponent } from './pages/projects/detail/project-detail.component';
import { SdlcProjectFormComponent } from './pages/projects/form/project-form.component';
import { SdlcMetricsComponent } from './pages/metrics/metrics.component';

export default [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: SdlcDashboardComponent
    },
    {
        path: 'projects',
        children: [
            {
                path: '',
                component: SdlcProjectListComponent
            },
            {
                path: 'new',
                component: SdlcProjectFormComponent
            },
            {
                path: 'edit/:id',
                component: SdlcProjectFormComponent
            },
            {
                path: ':id',
                component: SdlcProjectDetailComponent
            }
        ]
    },
    {
        path: 'metrics',
        component: SdlcMetricsComponent
    }
] as Routes;
