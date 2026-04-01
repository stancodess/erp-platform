/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation';

export const defaultNavigation: FuseNavigationItem[] = [
    {
        id   : 'example',
        title: 'Example',
        type : 'basic',
        icon : 'heroicons_outline:chart-pie',
        link : '/example'
    },
    {
        id      : 'monitoring',
        title   : 'Monitoreo',
        subtitle: 'Gestión de sistemas',
        type    : 'group',
        icon    : 'heroicons_outline:signal',
        children: [
            {
                id   : 'monitoring.n8n.instances',
                title: 'Instancias N8N',
                type : 'basic',
                icon : 'heroicons_outline:server',
                link : '/monitoring/n8n/instances'
            },
            {
                id   : 'monitoring.n8n.settings',
                title: 'Configuración',
                type : 'basic',
                icon : 'heroicons_outline:cog-6-tooth',
                link : '/monitoring/n8n/settings'
            }
        ]
    },
    {
        id      : 'sdlc',
        title   : 'Ciclo de Software',
        subtitle: 'Gestión SDLC',
        type    : 'group',
        icon    : 'heroicons_outline:rocket-launch',
        children: [
            {
                id   : 'sdlc.dashboard',
                title: 'Dashboard',
                type : 'basic',
                icon : 'heroicons_outline:home',
                link : '/sdlc/dashboard'
            },
            {
                id   : 'sdlc.projects',
                title: 'Proyectos',
                type : 'basic',
                icon : 'heroicons_outline:briefcase',
                link : '/sdlc/projects'
            },
            {
                id   : 'sdlc.metrics',
                title: 'Productividad',
                type : 'basic',
                icon : 'heroicons_outline:chart-bar',
                link : '/sdlc/metrics'
            }
        ]
    }
];
export const compactNavigation: FuseNavigationItem[] = [
    {
        id   : 'example',
        title: 'Example',
        type : 'basic',
        icon : 'heroicons_outline:chart-pie',
        link : '/example'
    },
    {
        id      : 'monitoring',
        title   : 'Monitoreo',
        type    : 'aside',
        icon    : 'heroicons_outline:signal',
        children: [
            {
                id   : 'monitoring.n8n.instances',
                title: 'Instancias N8N',
                type : 'basic',
                icon : 'heroicons_outline:server',
                link : '/monitoring/n8n/instances'
            },
            {
                id   : 'monitoring.n8n.settings',
                title: 'Configuración',
                type : 'basic',
                icon : 'heroicons_outline:cog-6-tooth',
                link : '/monitoring/n8n/settings'
            }
        ]
    },
    {
        id      : 'sdlc',
        title   : 'Ciclo de Software',
        type    : 'aside',
        icon    : 'heroicons_outline:rocket-launch',
        children: [
            {
                id   : 'sdlc.dashboard',
                title: 'Dashboard',
                type : 'basic',
                icon : 'heroicons_outline:home',
                link : '/sdlc/dashboard'
            },
            {
                id   : 'sdlc.projects',
                title: 'Proyectos',
                type : 'basic',
                icon : 'heroicons_outline:briefcase',
                link : '/sdlc/projects'
            },
            {
                id   : 'sdlc.metrics',
                title: 'Productividad',
                type : 'basic',
                icon : 'heroicons_outline:chart-bar',
                link : '/sdlc/metrics'
            }
        ]
    }
];
export const futuristicNavigation: FuseNavigationItem[] = [
    {
        id   : 'example',
        title: 'Example',
        type : 'basic',
        icon : 'heroicons_outline:chart-pie',
        link : '/example'
    },
    {
        id      : 'monitoring',
        title   : 'Monitoreo',
        type    : 'group',
        icon    : 'heroicons_outline:signal',
        children: [
            {
                id   : 'monitoring.n8n.instances',
                title: 'Instancias N8N',
                type : 'basic',
                icon : 'heroicons_outline:server',
                link : '/monitoring/n8n/instances'
            },
            {
                id   : 'monitoring.n8n.settings',
                title: 'Configuración',
                type : 'basic',
                icon : 'heroicons_outline:cog-6-tooth',
                link : '/monitoring/n8n/settings'
            }
        ]
    },
    {
        id      : 'sdlc',
        title   : 'Ciclo de Software',
        type    : 'group',
        icon    : 'heroicons_outline:rocket-launch',
        children: [
            {
                id   : 'sdlc.dashboard',
                title: 'Dashboard',
                type : 'basic',
                icon : 'heroicons_outline:home',
                link : '/sdlc/dashboard'
            },
            {
                id   : 'sdlc.projects',
                title: 'Proyectos',
                type : 'basic',
                icon : 'heroicons_outline:briefcase',
                link : '/sdlc/projects'
            },
            {
                id   : 'sdlc.metrics',
                title: 'Productividad',
                type : 'basic',
                icon : 'heroicons_outline:chart-bar',
                link : '/sdlc/metrics'
            }
        ]
    }
];
export const horizontalNavigation: FuseNavigationItem[] = [
    {
        id   : 'example',
        title: 'Example',
        type : 'basic',
        icon : 'heroicons_outline:chart-pie',
        link : '/example'
    },
    {
        id      : 'monitoring',
        title   : 'Monitoreo',
        type    : 'aside',
        icon    : 'heroicons_outline:signal',
        children: [
            {
                id   : 'monitoring.n8n.instances',
                title: 'Instancias N8N',
                type : 'basic',
                icon : 'heroicons_outline:server',
                link : '/monitoring/n8n/instances'
            },
            {
                id   : 'monitoring.n8n.settings',
                title: 'Configuración',
                type : 'basic',
                icon : 'heroicons_outline:cog-6-tooth',
                link : '/monitoring/n8n/settings'
            }
        ]
    },
    {
        id      : 'sdlc',
        title   : 'Ciclo de Software',
        type    : 'aside',
        icon    : 'heroicons_outline:rocket-launch',
        children: [
            {
                id   : 'sdlc.dashboard',
                title: 'Dashboard',
                type : 'basic',
                icon : 'heroicons_outline:home',
                link : '/sdlc/dashboard'
            },
            {
                id   : 'sdlc.projects',
                title: 'Proyectos',
                type : 'basic',
                icon : 'heroicons_outline:briefcase',
                link : '/sdlc/projects'
            },
            {
                id   : 'sdlc.metrics',
                title: 'Productividad',
                type : 'basic',
                icon : 'heroicons_outline:chart-bar',
                link : '/sdlc/metrics'
            }
        ]
    }
];
