# Tenanted.Organizations

## Overview

### Available Operations

* [getOrganizationDetails](#getorganizationdetails) - Get organization details
* [patchOrganizationDetails](#patchorganizationdetails) - Update organization details
* [listOrganizations](#listorganizations) - List organizations

## getOrganizationDetails

Returns the organization details for the org selected by Organization-Id, Connection-Id, or Entity-Id. Owners and contact SSN/DL are not included.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_organization_details" method="get" path="/organization-details" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetOrganizationDetailsRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetOrganizationDetailsSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->organizations->getOrganizationDetails(
    request: $request,
    security: $requestSecurity
);

if ($response->organizationProfile !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                  | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                 | [Operations\GetOrganizationDetailsRequest](../../Models/Operations/GetOrganizationDetailsRequest.md)                       | :heavy_check_mark:                                                                                                         | The request object to use for the request.                                                                                 |
| `security`                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\GetOrganizationDetailsSecurity](../../Models/tenanted/GetOrganizationDetailsSecurity.md) | :heavy_check_mark:                                                                                                         | The security requirements to use for the request.                                                                          |

### Response

**[?Operations\GetOrganizationDetailsResponse](../../Models/Operations/GetOrganizationDetailsResponse.md)**

### Errors

| Error Type                                           | Status Code                                          | Content Type                                         |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope       | 400, 401, 404                                        | application/json                                     |
| \KintsugiTax\SDK\Models\Tenanted\HTTPValidationError | 422                                                  | application/json                                     |
| Errors\APIException                                  | 4XX, 5XX                                             | \*/\*                                                |

## patchOrganizationDetails

Partial update of business details, addresses, and contact. Send only the fields you want to change: an omitted section or field is left unchanged, and a sent field is written exactly as sent. Send null to clear a field whose description says it accepts null; null on any other field returns 422. Send null for `taxId` to remove the tax id. `taxId` needs an incorporation country, sent or stored, or the request returns 400. A US `ein` that fails the format or all-zero check returns 400. Creates the details row on the first write. Contact SSN/DL and auto-file flags are not accepted.

### Example Usage

<!-- UsageSnippet language="php" operationID="patch_organization_details" method="patch" path="/organization-details" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\PatchOrganizationDetailsRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    organizationDetailsPatch: new \KintsugiTax\SDK\Models\Tenanted\OrganizationDetailsPatch(
        businessDetails: new \KintsugiTax\SDK\Models\Tenanted\BusinessDetailsUpdate(
            businessName: 'Acme Inc',
            publicEntityTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicEntityTypeEnum::Llc,
            dba: 'Acme',
            incorporationState: 'DE',
            incorporationCountryCode: 'US',
            ein: '12-3456789',
            businessDescription: 'Sells software',
            firstOperationsDate: LocalDate::parse('2020-01-15'),
            taxId: '12-3456789',
            homeStateRegistration: 'HS-001',
            naics: '541511',
            businessPhone: '+1-415-555-0100',
            businessEmail: 'ops@acme.example',
            businessFiscalYearEnd: LocalDate::parse('2026-12-31'),
            publicAccountingModelEnum: \KintsugiTax\SDK\Models\Tenanted\PublicAccountingModelEnum::Accrual,
            businessWebsites: [
                'acme.com',
                'https://shop.acme.com',
            ],
        ),
        addresses: new \KintsugiTax\SDK\Models\Tenanted\AddressesUpdate(
            company: new \KintsugiTax\SDK\Models\Tenanted\CompanyAddressUpdate(
                address1: '123 Main St',
                address2: 'Suite 100',
                city: 'San Francisco',
                state: 'CA',
                postalCode: '94105',
                countryCode: 'US',
                cityIsUnincorporated: false,
            ),
            business: new \KintsugiTax\SDK\Models\Tenanted\AddressUpdate(
                address1: '123 Main St',
                address2: 'Suite 100',
                city: 'San Francisco',
                state: 'CA',
                postalCode: '94105',
                countryCode: 'US',
            ),
            mailing: new \KintsugiTax\SDK\Models\Tenanted\AddressUpdate(
                address1: '123 Main St',
                address2: 'Suite 100',
                city: 'San Francisco',
                state: 'CA',
                postalCode: '94105',
                countryCode: 'US',
            ),
        ),
        contact: new \KintsugiTax\SDK\Models\Tenanted\ContactUpdate(
            name: 'Jane Doe',
            phone: '+1-415-555-0101',
            email: 'jane@acme.example',
            dob: LocalDate::parse('1985-04-12'),
            title: 'CEO',
            address1: '456 Oak Ave',
            city: 'Oakland',
            state: 'CA',
            postalCode: '94607',
            countryCode: 'US',
        ),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\PatchOrganizationDetailsSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->organizations->patchOrganizationDetails(
    request: $request,
    security: $requestSecurity
);

if ($response->organizationProfile !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                      | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                     | [Operations\PatchOrganizationDetailsRequest](../../Models/Operations/PatchOrganizationDetailsRequest.md)                       | :heavy_check_mark:                                                                                                             | The request object to use for the request.                                                                                     |
| `security`                                                                                                                     | [\KintsugiTax\SDK\Models\Tenanted\PatchOrganizationDetailsSecurity](../../Models/tenanted/PatchOrganizationDetailsSecurity.md) | :heavy_check_mark:                                                                                                             | The security requirements to use for the request.                                                                              |

### Response

**[?Operations\PatchOrganizationDetailsResponse](../../Models/Operations/PatchOrganizationDetailsResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 404, 422                             | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listOrganizations

List the organizations your credential can access, keyset-paginated and ordered by name. A portfolio credential lists every organization it owns; narrow to one with an `Organization-Id` selector. A user session can pass `membersOnly` to list the organizations it belongs to directly (`true`) or those plus its portfolio organizations (`false`), and `selectedOrganizationId` to show one organization first. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page. Optionally filter by `search` (name substring) and `status`. Each row is lean by default; pass `expand=details` to embed the directory-detail fields (entity type, masked EIN, industry, primary contact, registered-state count, portfolio join date) under `details` in the same call. Pass `expand=filingMetrics` to embed each organization's filing rollup (total, filed, pending approval, overdue and total liability) under `filingMetrics`. Repeat `expand` to embed both.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_organizations" method="get" path="/organizations" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListOrganizationsRequest(
    selectedOrganizationId: 'orgn_12345',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListOrganizationsSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->organizations->listOrganizations(
    request: $request,
    security: $requestSecurity
);

if ($response->organizationPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                        | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                       | [Operations\ListOrganizationsRequest](../../Models/Operations/ListOrganizationsRequest.md)                       | :heavy_check_mark:                                                                                               | The request object to use for the request.                                                                       |
| `security`                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListOrganizationsSecurity](../../Models/tenanted/ListOrganizationsSecurity.md) | :heavy_check_mark:                                                                                               | The security requirements to use for the request.                                                                |

### Response

**[?Operations\ListOrganizationsResponse](../../Models/Operations/ListOrganizationsResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |