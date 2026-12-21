# Tenanted.Connections

## Overview

### Available Operations

* [listConnectionsConnectionsGet](#listconnectionsconnectionsget) - List connections
* [enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost](#enabletaxcollectionconnectionsconnidenabletaxcollectionpost) - Enable tax collection on a connection

## listConnectionsConnectionsGet

List connections across every organization your credential can access (portfolio-wide), keyset-paginated. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page. Each connection maps a platform entity (`platformEntityId`) to an organization (`organizationId`), so an integration can discover which entity belongs to which org. Optionally narrow with `status` / `source` and order with `sort` / `order`; a cursor is only valid for the sort, the filters, AND the organization scope it was issued under -- change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_connections_connections_get" method="get" path="/connections" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListConnectionsConnectionsGetRequest(
    status: 'ACTIVE,CONNECTION_ERROR',
    source: 'SHOPIFY,QUICKBOOKS',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListConnectionsConnectionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->connections->listConnectionsConnectionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->connectionPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                               | [Operations\ListConnectionsConnectionsGetRequest](../../Models/Operations/ListConnectionsConnectionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                       | The request object to use for the request.                                                                                               |
| `security`                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\ListConnectionsConnectionsGetSecurity](../../Models/tenanted/ListConnectionsConnectionsGetSecurity.md) | :heavy_check_mark:                                                                                                                       | The security requirements to use for the request.                                                                                        |

### Response

**[?Operations\ListConnectionsConnectionsGetResponse](../../Models/Operations/ListConnectionsConnectionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost

Enable tax calculation (L2) on a connection. A no-op that returns the connection's settings unchanged if it is already enabled. Returns 400 if the connection is not ready for tax calculation or has opted out of tax collection, or if the connected platform needs a setting changed first, such as a missing Saleor app permission. Returns 403 if the connection is an Ordway connection your credential is not permitted to enable L2 on. Returns 404 if the connection does not exist or belongs to an organization your credential cannot access. A multi-org credential must send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector, or gets a 400. Returns 503 if a per-connector tax-provisioning call fails, or while another tax change for the same Saleor store is running; retrying may succeed. The optional body takes `viaL2Checklist` and `requestId`.

### Example Usage

<!-- UsageSnippet language="php" operationID="enable_tax_collection_connections__conn_id__enable_tax_collection_post" method="post" path="/connections/{conn_id}/enable-tax-collection" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostRequest(
    connId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    connectionTaxCollectionRequest: new \KintsugiTax\SDK\Models\Tenanted\ConnectionTaxCollectionRequest(
        requestId: 'b3f2c1a0-1e2d-4a3b-9c8d-7e6f5a4b3c2d',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->connections->enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost(
    request: $request,
    security: $requestSecurity
);

if ($response->connectionSettings !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                            | Type                                                                                                                                                                                                 | Required                                                                                                                                                                                             | Description                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                           | [Operations\EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostRequest](../../Models/Operations/EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                   | The request object to use for the request.                                                                                                                                                           |
| `security`                                                                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostSecurity](../../Models/tenanted/EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                   | The security requirements to use for the request.                                                                                                                                                    |

### Response

**[?Operations\EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostResponse](../../Models/Operations/EnableTaxCollectionConnectionsConnIdEnableTaxCollectionPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |