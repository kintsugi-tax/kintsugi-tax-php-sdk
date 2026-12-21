# Tenanted.Attachments

## Overview

### Available Operations

* [listAttachmentsAttachmentsGet](#listattachmentsattachmentsget) - List attachments for a related entity

## listAttachmentsAttachmentsGet

List the attachments held against one related entity, most recent first. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. `relatedEntityId` and `relatedEntityType` are both required; the type is `EXEMPTION`, `FILING`, `FILING_DOCUMENT` or `REGISTRATION`. A `REGISTRATION` listing returns every attachment stored on that registration that your organizations own, whoever uploaded it. Returns an empty list when the entity has no attachments, or is not one your credential can access.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_attachments_attachments_get" method="get" path="/attachments" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListAttachmentsAttachmentsGetRequest(
    relatedEntityId: 'exmp_2mNpQr7Ls8f3k',
    relatedEntityType: 'EXEMPTION',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListAttachmentsAttachmentsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->attachments->listAttachmentsAttachmentsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->responseListAttachmentsAttachmentsGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                               | [Operations\ListAttachmentsAttachmentsGetRequest](../../Models/Operations/ListAttachmentsAttachmentsGetRequest.md)                       | :heavy_check_mark:                                                                                                                       | The request object to use for the request.                                                                                               |
| `security`                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\ListAttachmentsAttachmentsGetSecurity](../../Models/tenanted/ListAttachmentsAttachmentsGetSecurity.md) | :heavy_check_mark:                                                                                                                       | The security requirements to use for the request.                                                                                        |

### Response

**[?Operations\ListAttachmentsAttachmentsGetResponse](../../Models/Operations/ListAttachmentsAttachmentsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |