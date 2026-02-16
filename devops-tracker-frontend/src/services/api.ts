const API_BASE_URL = 'http://localhost:8080/api/v1';

export interface Deployment {
    id: string;
    applicationName: string;
    deploymentDate: string;
    description: string;
    applicationPath: string;
    createdAt: string;
}

export interface DowntimeReport {
    id: string;
    applicationName: string;
    servicesAffected: string;
    startTime: string;
    endTime?: string;
    durationMinutes?: number;
    severity: 'HIGH' | 'MEDIUM' | 'LOW';
    description: string;
    createdAt: string;
}

export interface Stats {
    totalIncidents: number;
    highSeverityCount: number;
    averageResolutionTimeMinutes: number;
}

export const api = {
    getDeployments: async (appName?: string): Promise<Deployment[]> => {
        const url = new URL(`${API_BASE_URL}/deployments`);
        if (appName) url.searchParams.append('app_name', appName);
        const res = await fetch(url.toString());
        return res.json();
    },

    createDeployment: async (data: Partial<Deployment>): Promise<Deployment> => {
        const res = await fetch(`${API_BASE_URL}/deployments`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return res.json();
    },

    getDowntimeReports: async (severity?: string): Promise<DowntimeReport[]> => {
        const url = new URL(`${API_BASE_URL}/downtime-reports`);
        if (severity) url.searchParams.append('severity', severity);
        const res = await fetch(url.toString());
        return res.json();
    },

    getStats: async (): Promise<Stats> => {
        const res = await fetch(`${API_BASE_URL}/downtime-reports/stats`);
        return res.json();
    },

    createDowntimeReport: async (data: Partial<DowntimeReport>): Promise<DowntimeReport> => {
        const res = await fetch(`${API_BASE_URL}/downtime-reports`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return res.json();
    },

    exportData: (type: 'deployments' | 'downtime', format: 'csv' | 'pdf') => {
        const url = `${API_BASE_URL}/export/${type}?format=${format}`;
        window.open(url, '_blank');
    }
};
