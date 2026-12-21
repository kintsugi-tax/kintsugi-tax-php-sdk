# Tenanted.Nexus

## Overview

### Available Operations

* [listNexus](#listnexus) - List nexus determinations
* [getNexusNexusNexusIdGet](#getnexusnexusnexusidget) - Get a nexus determination

## listNexus

Returns a keyset page of nexus determinations for organizations your credential owns. Send `Organization-Id`, `Connection-Id`, or `Entity-Id` to narrow to one organization. A cursor is valid only for the filters and organization scope that issued it. Each row is lean by default; pass `expand=periods` to embed its period history under `periods`, or get a nexus by ID for typed periods and transaction totals. `hasPeriods` tells a row with history from one without. `registration` embeds the registration that covers the nexus, or `null`.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_nexus" method="get" path="/nexus" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListNexusRequest(
    status: 'EXPOSED,APPROACHING',
    countryCode: 'US,CA',
    stateCode: 'CA,NY',
    taxType: 'SALES_TAX,USE_TAX',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListNexusSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->nexus->listNexus(
    request: $request,
    security: $requestSecurity
);

if ($response->nexusPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                        | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `$request`                                                                                       | [Operations\ListNexusRequest](../../Models/Operations/ListNexusRequest.md)                       | :heavy_check_mark:                                                                               | The request object to use for the request.                                                       |
| `security`                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListNexusSecurity](../../Models/tenanted/ListNexusSecurity.md) | :heavy_check_mark:                                                                               | The security requirements to use for the request.                                                |

### Response

**[?Operations\ListNexusResponse](../../Models/Operations/ListNexusResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getNexusNexusNexusIdGet

Returns one nexus determination, including typed period history. Searches every organization your credential owns. Returns 404 if the nexus does not exist or is not visible to your credential.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_nexus_nexus__nexus_id__get" method="get" path="/nexus/{nexus_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetNexusNexusNexusIdGetRequest(
    nexusId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetNexusNexusNexusIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->nexus->getNexusNexusNexusIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->nexus !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                    | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                   | [Operations\GetNexusNexusNexusIdGetRequest](../../Models/Operations/GetNexusNexusNexusIdGetRequest.md)                       | :heavy_check_mark:                                                                                                           | The request object to use for the request.                                                                                   |
| `security`                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\GetNexusNexusNexusIdGetSecurity](../../Models/tenanted/GetNexusNexusNexusIdGetSecurity.md) | :heavy_check_mark:                                                                                                           | The security requirements to use for the request.                                                                            |

### Response

**[?Operations\GetNexusNexusNexusIdGetResponse](../../Models/Operations/GetNexusNexusNexusIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |