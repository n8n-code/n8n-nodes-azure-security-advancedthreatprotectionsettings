import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSecurityAdvancedthreatprotectionsettings implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Security Advancedthreatprotectionsettings',
                name: 'N8nDevAzureSecurityAdvancedthreatprotectionsettings',
                icon: { light: 'file:./azure-security-advancedthreatprotectionsettings.png', dark: 'file:./azure-security-advancedthreatprotectionsettings.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure Security Center API specification for Microsoft.Security resource provider.',
                defaults: { name: 'Azure Security Advancedthreatprotectionsettings' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSecurityAdvancedthreatprotectionsettingsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
