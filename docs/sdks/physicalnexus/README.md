# Tenanted.PhysicalNexus

## Overview

### Available Operations

* [listPhysicalNexus](#listphysicalnexus) - List physical presences
* [createPhysicalNexus](#createphysicalnexus) - Record a physical presence
* [listPhysicalNexusCategories](#listphysicalnexuscategories) - List the physical presence category catalog
* [getPhysicalNexusPhysicalNexusPhysicalNexusIdGet](#getphysicalnexusphysicalnexusphysicalnexusidget) - Get a physical presence
* [updatePhysicalNexusPhysicalNexusPhysicalNexusIdPatch](#updatephysicalnexusphysicalnexusphysicalnexusidpatch) - Update a physical presence
* [deletePhysicalNexusPhysicalNexusPhysicalNexusIdDelete](#deletephysicalnexusphysicalnexusphysicalnexusiddelete) - Delete a physical presence

## listPhysicalNexus

Returns a keyset page of the physical presences recorded for organizations your credential owns. Defaults to country, then state, then category order; sort with `orderBy`/`order`, and omit `orderBy` to page in that default order. Send `Organization-Id`, `Connection-Id`, or `Entity-Id` to narrow to one organization. A cursor is valid only for the sort, filters and organization scope that issued it.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_physical_nexus" method="get" path="/physical-nexus" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListPhysicalNexusRequest(
    countryCode: 'US,CA',
    stateCode: 'CA,NY',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListPhysicalNexusSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->listPhysicalNexus(
    request: $request,
    security: $requestSecurity
);

if ($response->physicalNexusPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                        | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                       | [Operations\ListPhysicalNexusRequest](../../Models/Operations/ListPhysicalNexusRequest.md)                       | :heavy_check_mark:                                                                                               | The request object to use for the request.                                                                       |
| `security`                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListPhysicalNexusSecurity](../../Models/tenanted/ListPhysicalNexusSecurity.md) | :heavy_check_mark:                                                                                               | The security requirements to use for the request.                                                                |

### Response

**[?Operations\ListPhysicalNexusResponse](../../Models/Operations/ListPhysicalNexusResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## createPhysicalNexus

Record a physical presence in one jurisdiction. Recording a presence can establish nexus there, so the jurisdiction's exposure is recalculated. One record exists per organization, jurisdiction and category: a second create for the same three returns 200. A category the jurisdiction does not accept returns 400; get the accepted set from `GET /physical-nexus/categories`.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_physical_nexus" method="post" path="/physical-nexus" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreatePhysicalNexusRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    physicalNexusCreate: new \KintsugiTax\SDK\Models\Tenanted\PhysicalNexusCreate(
        countryCode: 'US',
        stateCode: 'CA',
        publicPhysicalNexusCategoryEnum: \KintsugiTax\SDK\Models\Tenanted\PublicPhysicalNexusCategoryEnum::DeliveryByOwnVehicles,
        startDate: LocalDate::parse('2026-01-01'),
        endDate: LocalDate::parse('2026-12-31'),
        externalId: 'hris-4471',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreatePhysicalNexusSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->createPhysicalNexus(
    request: $request,
    security: $requestSecurity
);

if ($response->physicalNexus !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                            | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                           | [Operations\CreatePhysicalNexusRequest](../../Models/Operations/CreatePhysicalNexusRequest.md)                       | :heavy_check_mark:                                                                                                   | The request object to use for the request.                                                                           |
| `security`                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreatePhysicalNexusSecurity](../../Models/tenanted/CreatePhysicalNexusSecurity.md) | :heavy_check_mark:                                                                                                   | The security requirements to use for the request.                                                                    |

### Response

**[?Operations\CreatePhysicalNexusResponse](../../Models/Operations/CreatePhysicalNexusResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listPhysicalNexusCategories

List the physical presence categories a jurisdiction accepts. Each `name` is a value `category` accepts on a create or an update, and `isCategoryAssigned` reports whether the organization already records that category in this jurisdiction. Because that flag is organization data, this route needs exactly one organization: send `Organization-Id`, `Connection-Id`, or `Entity-Id` if your credential reaches more than one.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_physical_nexus_categories" method="get" path="/physical-nexus/categories" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListPhysicalNexusCategoriesRequest(
    countryCode: 'US',
    stateCode: 'CA',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListPhysicalNexusCategoriesSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->listPhysicalNexusCategories(
    request: $request,
    security: $requestSecurity
);

if ($response->responseListPhysicalNexusCategories !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                           | [Operations\ListPhysicalNexusCategoriesRequest](../../Models/Operations/ListPhysicalNexusCategoriesRequest.md)                       | :heavy_check_mark:                                                                                                                   | The request object to use for the request.                                                                                           |
| `security`                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\ListPhysicalNexusCategoriesSecurity](../../Models/tenanted/ListPhysicalNexusCategoriesSecurity.md) | :heavy_check_mark:                                                                                                                   | The security requirements to use for the request.                                                                                    |

### Response

**[?Operations\ListPhysicalNexusCategoriesResponse](../../Models/Operations/ListPhysicalNexusCategoriesResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getPhysicalNexusPhysicalNexusPhysicalNexusIdGet

Returns one physical presence. Searches every organization your credential owns, so no selector is needed for a known id. Returns 404 if the record does not exist or is not visible to your credential.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_physical_nexus_physical_nexus__physical_nexus_id__get" method="get" path="/physical-nexus/{physical_nexus_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetRequest(
    physicalNexusId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->getPhysicalNexusPhysicalNexusPhysicalNexusIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->physicalNexus !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                    | Type                                                                                                                                                                         | Required                                                                                                                                                                     | Description                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                   | [Operations\GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetRequest](../../Models/Operations/GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                           | The request object to use for the request.                                                                                                                                   |
| `security`                                                                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetSecurity](../../Models/tenanted/GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                                           | The security requirements to use for the request.                                                                                                                            |

### Response

**[?Operations\GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetResponse](../../Models/Operations/GetPhysicalNexusPhysicalNexusPhysicalNexusIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updatePhysicalNexusPhysicalNexusPhysicalNexusIdPatch

Update a physical presence. A field you omit is left unchanged. Send `endDate` as null to reopen a closed presence; null on any other field returns 422. Changing the category or the dates can change whether the jurisdiction has nexus, so its exposure is recalculated. The jurisdiction itself is not editable: delete the record and create it under the country and state you want. A category the jurisdiction does not accept returns 400, and a category already recorded for this jurisdiction returns 409.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_physical_nexus_physical_nexus__physical_nexus_id__patch" method="patch" path="/physical-nexus/{physical_nexus_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchRequest(
    physicalNexusId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    physicalNexusUpdate: new \KintsugiTax\SDK\Models\Tenanted\PhysicalNexusUpdate(
        startDate: LocalDate::parse('2026-01-01'),
        endDate: LocalDate::parse('2026-12-31'),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->updatePhysicalNexusPhysicalNexusPhysicalNexusIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->physicalNexus !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                              | Type                                                                                                                                                                                   | Required                                                                                                                                                                               | Description                                                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                             | [Operations\UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchRequest](../../Models/Operations/UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                                                     | The request object to use for the request.                                                                                                                                             |
| `security`                                                                                                                                                                             | [\KintsugiTax\SDK\Models\Tenanted\UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchSecurity](../../Models/tenanted/UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                                                     | The security requirements to use for the request.                                                                                                                                      |

### Response

**[?Operations\UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchResponse](../../Models/Operations/UpdatePhysicalNexusPhysicalNexusPhysicalNexusIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## deletePhysicalNexusPhysicalNexusPhysicalNexusIdDelete

Delete a physical presence. Removing it can end nexus in that jurisdiction, so the jurisdiction's exposure is recalculated. Returns 404 if the record does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="delete_physical_nexus_physical_nexus__physical_nexus_id__delete" method="delete" path="/physical-nexus/{physical_nexus_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest(
    physicalNexusId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->physicalNexus->deletePhysicalNexusPhysicalNexusPhysicalNexusIdDelete(
    request: $request,
    security: $requestSecurity
);

if ($response->statusCode === 200) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                | Type                                                                                                                                                                                     | Required                                                                                                                                                                                 | Description                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                               | [Operations\DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest](../../Models/Operations/DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteRequest.md)                       | :heavy_check_mark:                                                                                                                                                                       | The request object to use for the request.                                                                                                                                               |
| `security`                                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteSecurity](../../Models/tenanted/DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteSecurity.md) | :heavy_check_mark:                                                                                                                                                                       | The security requirements to use for the request.                                                                                                                                        |

### Response

**[?Operations\DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteResponse](../../Models/Operations/DeletePhysicalNexusPhysicalNexusPhysicalNexusIdDeleteResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |