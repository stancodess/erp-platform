import { Routes } from '@angular/router';

export default [
    // Redirect /monitoring/n8n → instances list
    { path: '', redirectTo: 'instances', pathMatch: 'full' },

    // Instance list
    {
        path: 'instances',
        loadComponent: () =>
            import('./pages/instances/list/instance-list.component').then(
                m => m.N8nInstanceListComponent
            ),
    },

    // Create new instance
    {
        path: 'instances/new',
        loadComponent: () =>
            import('./pages/instances/form/instance-form.component').then(
                m => m.N8nInstanceFormComponent
            ),
        data: { mode: 'create' },
    },

    // Instance detail
    {
        path: 'instances/:id',
        loadComponent: () =>
            import('./pages/instances/detail/instance-detail.component').then(
                m => m.N8nInstanceDetailComponent
            ),
    },

    // Edit instance
    {
        path: 'instances/:id/edit',
        loadComponent: () =>
            import('./pages/instances/form/instance-form.component').then(
                m => m.N8nInstanceFormComponent
            ),
        data: { mode: 'edit' },
    },

    // Workflow detail
    {
        path: 'workflows/:id',
        loadComponent: () =>
            import('./pages/workflow-detail/workflow-detail.component').then(
                m => m.N8nWorkflowDetailComponent
            ),
    },

    // Module settings
    {
        path: 'settings',
        loadComponent: () =>
            import('./pages/settings/settings.component').then(
                m => m.N8nSettingsComponent
            ),
    },
] as Routes;
