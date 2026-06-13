import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSecurityAdvancedthreatprotectionsettingsApi implements ICredentialType {
        name = 'N8nDevAzureSecurityAdvancedthreatprotectionsettingsApi';

        displayName = 'Azure Security Advancedthreatprotectionsettings API';

        icon: Icon = { light: 'file:../nodes/AzureSecurityAdvancedthreatprotectionsettings/azure-security-advancedthreatprotectionsettings.png', dark: 'file:../nodes/AzureSecurityAdvancedthreatprotectionsettings/azure-security-advancedthreatprotectionsettings.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Security Advancedthreatprotectionsettings API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
