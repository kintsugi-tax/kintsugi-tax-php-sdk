# Tenanted.Customers

## Overview

### Available Operations

* [createCustomerCustomersPost](#createcustomercustomerspost) - Create a customer
* [listCustomersCustomersGet](#listcustomerscustomersget) - List customers
* [getCustomerCustomersCustomerIdGet](#getcustomercustomerscustomeridget) - Get a customer by id
* [updateCustomerCustomersCustomerIdPatch](#updatecustomercustomerscustomeridpatch) - Update a customer
* [archiveCustomerCustomersCustomerIdDelete](#archivecustomercustomerscustomeriddelete) - Archive a customer
* [upsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPost](#upsertcustomertaxregistrationcustomerscustomeridtaxregistrationspost) - Upsert a customer tax registration by tax id

## createCustomerCustomersPost

Create a customer in the resolved organization. Idempotent on `externalId` and `source`, and additionally on `connectionId` when you send one: sending the same values again returns the existing customer unchanged and responds `200` instead of creating a duplicate. The customer is not updated by this call; use `PATCH /customers/{customerId}` to update. Omitting `connectionId` matches an existing customer with that `externalId` and `source` whatever its connection. If the match is a customer you previously deleted, it is restored (not duplicated) so its transactions and exemptions stay attached to it. A new customer is always `ACTIVE`; delete one with `DELETE`.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_customer_customers_post" method="post" path="/customers" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateCustomerCustomersPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    customerCreate: new \KintsugiTax\SDK\Models\Tenanted\CustomerCreate(
        externalId: 'cust-1001',
        name: 'Acme Corp',
        source: Tenanted\CustomerCreateSource::Api,
        taxRegistrations: [
            new \KintsugiTax\SDK\Models\Tenanted\CustomerTaxRegistrationWrite(
                countryCode: 'CA',
                publicCustomerTaxTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicCustomerTaxTypeEnum::Unknown,
                taxId: '123456789RT0001',
            ),
        ],
        state: 'CA',
        postalCode: '94105',
        countryCode: 'US',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateCustomerCustomersPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->createCustomerCustomersPost(
    request: $request,
    security: $requestSecurity
);

if ($response->customer !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                           | [Operations\CreateCustomerCustomersPostRequest](../../Models/Operations/CreateCustomerCustomersPostRequest.md)                       | :heavy_check_mark:                                                                                                                   | The request object to use for the request.                                                                                           |
| `security`                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreateCustomerCustomersPostSecurity](../../Models/tenanted/CreateCustomerCustomersPostSecurity.md) | :heavy_check_mark:                                                                                                                   | The security requirements to use for the request.                                                                                    |

### Response

**[?Operations\CreateCustomerCustomersPostResponse](../../Models/Operations/CreateCustomerCustomersPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listCustomersCustomersGet

List customers, keyset-paginated. Covers every organization your credential can access; pass an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` or `previousCursor` to page; Archived customers are excluded. `hasMore` and `hasPrevious` report whether a page exists that way. A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_customers_customers_get" method="get" path="/customers" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListCustomersCustomersGetRequest(
    country: 'US,CA',
    state: 'CA,NY',
    source: 'SHOPIFY,API',
    taxIdValidationStatus: 'invalid,unable_to_check',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListCustomersCustomersGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->listCustomersCustomersGet(
    request: $request,
    security: $requestSecurity
);

if ($response->customerPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                        | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                       | [Operations\ListCustomersCustomersGetRequest](../../Models/Operations/ListCustomersCustomersGetRequest.md)                       | :heavy_check_mark:                                                                                                               | The request object to use for the request.                                                                                       |
| `security`                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListCustomersCustomersGetSecurity](../../Models/tenanted/ListCustomersCustomersGetSecurity.md) | :heavy_check_mark:                                                                                                               | The security requirements to use for the request.                                                                                |

### Response

**[?Operations\ListCustomersCustomersGetResponse](../../Models/Operations/ListCustomersCustomersGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getCustomerCustomersCustomerIdGet

Fetch a single customer by id. Returns 404 if the customer does not exist, is archived, or belongs to an organization your credential cannot access. A customer you cannot access and one that does not exist return the same 404, so the API never confirms an id exists.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_customer_customers__customer_id__get" method="get" path="/customers/{customer_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetCustomerCustomersCustomerIdGetRequest(
    customerId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetCustomerCustomersCustomerIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->getCustomerCustomersCustomerIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->customer !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                        | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                       | [Operations\GetCustomerCustomersCustomerIdGetRequest](../../Models/Operations/GetCustomerCustomersCustomerIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                               | The request object to use for the request.                                                                                                       |
| `security`                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\GetCustomerCustomersCustomerIdGetSecurity](../../Models/tenanted/GetCustomerCustomersCustomerIdGetSecurity.md) | :heavy_check_mark:                                                                                                                               | The security requirements to use for the request.                                                                                                |

### Response

**[?Operations\GetCustomerCustomersCustomerIdGetResponse](../../Models/Operations/GetCustomerCustomersCustomerIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateCustomerCustomersCustomerIdPatch

Update a customer in the resolved organization. Only the fields you send are applied. Sending any address field resets `addressStatus` to `UNVERIFIED`; the new address is validated the next time the customer is processed, not during this call. `taxRegistrations` upserts each entry on its `(countryCode, taxType)` pair and leaves unlisted registrations alone; it cannot remove one, and `null` is rejected. With `countryCode` `US` or `CA`, an unrecognized `state` is rejected with 422.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_customer_customers__customer_id__patch" method="patch" path="/customers/{customer_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateCustomerCustomersCustomerIdPatchRequest(
    customerId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    customerUpdate: new \KintsugiTax\SDK\Models\Tenanted\CustomerUpdate(
        countryCode: 'US',
        taxRegistrations: [
            new \KintsugiTax\SDK\Models\Tenanted\CustomerTaxRegistrationWrite(
                countryCode: 'CA',
                publicCustomerTaxTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicCustomerTaxTypeEnum::Pst,
                taxId: '123456789RT0001',
            ),
        ],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateCustomerCustomersCustomerIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->updateCustomerCustomersCustomerIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->customer !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                  | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                 | [Operations\UpdateCustomerCustomersCustomerIdPatchRequest](../../Models/Operations/UpdateCustomerCustomersCustomerIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                         | The request object to use for the request.                                                                                                                 |
| `security`                                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\UpdateCustomerCustomersCustomerIdPatchSecurity](../../Models/tenanted/UpdateCustomerCustomersCustomerIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                         | The security requirements to use for the request.                                                                                                          |

### Response

**[?Operations\UpdateCustomerCustomersCustomerIdPatchResponse](../../Models/Operations/UpdateCustomerCustomersCustomerIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## archiveCustomerCustomersCustomerIdDelete

Delete a customer. It is removed from this API: afterwards it is absent from `GET /customers` and returns 404 from every read and write, exactly as a customer that never existed does. Creating a customer again with the same `externalId` and `source` restores this one instead of making a second, so its transactions and exemptions stay attached to it. Returns 404 if the customer does not exist, is already deleted, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="archive_customer_customers__customer_id__delete" method="delete" path="/customers/{customer_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ArchiveCustomerCustomersCustomerIdDeleteRequest(
    customerId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ArchiveCustomerCustomersCustomerIdDeleteSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->archiveCustomerCustomersCustomerIdDelete(
    request: $request,
    security: $requestSecurity
);

if ($response->statusCode === 200) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                      | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                     | [Operations\ArchiveCustomerCustomersCustomerIdDeleteRequest](../../Models/Operations/ArchiveCustomerCustomersCustomerIdDeleteRequest.md)                       | :heavy_check_mark:                                                                                                                                             | The request object to use for the request.                                                                                                                     |
| `security`                                                                                                                                                     | [\KintsugiTax\SDK\Models\Tenanted\ArchiveCustomerCustomersCustomerIdDeleteSecurity](../../Models/tenanted/ArchiveCustomerCustomersCustomerIdDeleteSecurity.md) | :heavy_check_mark:                                                                                                                                             | The security requirements to use for the request.                                                                                                              |

### Response

**[?Operations\ArchiveCustomerCustomersCustomerIdDeleteResponse](../../Models/Operations/ArchiveCustomerCustomersCustomerIdDeleteResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## upsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPost

Create or update a tax registration. Send `countryCode` and `taxType` together to validate `taxId` against that pair; omit both to derive from `taxId` and the customer's country. Always `200`. `400` if `taxId` is invalid, mismatched, or only one field is sent. `404` if the customer doesn't exist.

### Example Usage

<!-- UsageSnippet language="php" operationID="upsert_customer_tax_registration_customers__customer_id__tax_registrations_post" method="post" path="/customers/{customer_id}/tax-registrations" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostRequest(
    customerId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    customerTaxRegistrationUpsert: new \KintsugiTax\SDK\Models\Tenanted\CustomerTaxRegistrationUpsert(
        taxId: '123456789RT0001',
        countryCode: 'CA',
        taxType: \KintsugiTax\SDK\Models\Tenanted\TenantedPublicCustomerTaxTypeEnumPublicCustomerTaxTypeEnum::GstHst,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->customers->upsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->customerTaxRegistration !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                              | Type                                                                                                                                                                                                                   | Required                                                                                                                                                                                                               | Description                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                                             | [Operations\UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostRequest](../../Models/Operations/UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                     | The request object to use for the request.                                                                                                                                                                             |
| `security`                                                                                                                                                                                                             | [\KintsugiTax\SDK\Models\Tenanted\UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostSecurity](../../Models/tenanted/UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                     | The security requirements to use for the request.                                                                                                                                                                      |

### Response

**[?Operations\UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostResponse](../../Models/Operations/UpsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |