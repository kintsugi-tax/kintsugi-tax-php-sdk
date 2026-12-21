# Tenanted.TaxEstimations

## Overview

### Available Operations

* [createTaxEstimateTaxEstimationsPost](#createtaxestimatetaxestimationspost) - Estimate tax on a transaction

## createTaxEstimateTaxEstimationsPost

Estimate the tax due on a transaction without recording it. Nothing is stored and the estimate is not retrievable afterwards, so send the same request again to price it again.

The estimate is computed for exactly one organization: send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector, which a credential owning more than one organization must do.

Each line names either an `externalProductId` you have already created or a `productCategory` and `productSubcategory` pair, which is priced without creating a product. An `externalProductId` is unique only within a connection, so when the same id exists in more than one of your connections, send a `Connection-Id` to price against that connection's product; without one an ambiguous id returns 400. Addresses are validated as part of the estimate: an address that cannot be validated returns 400, one in a country Kintsugi does not cover returns 422, and an address-validation outage returns 503.

Tax is only due where an active registration covers the destination, so `hasActiveRegistration` false comes back with every amount at zero. Set `simulateActiveRegistration` to see what the transaction would be taxed at if you were registered there.

### Example Usage: categoryPair

<!-- UsageSnippet language="php" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="categoryPair" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateTaxEstimateTaxEstimationsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    taxEstimateCreate: new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateCreate(
        externalId: 'txn-1001',
        date: Utils\Utils::parseDateTime('2026-07-28T12:00:00Z'),
        currency: 'USD',
        addresses: [
            new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateAddressCreate(
                publicEstimateAddressTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicEstimateAddressTypeEnum::ShipTo,
                city: 'Austin',
                state: 'TX',
                postalCode: '78701',
                countryCode: 'US',
            ),
        ],
        transactionItems: [
            new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateItemCreate(
                externalId: 'item-1',
                productCategory: 'Physical',
                productSubcategory: 'General Clothing',
                quantity: '2',
                amount: '100.00',
            ),
        ],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateTaxEstimateTaxEstimationsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->taxEstimations->createTaxEstimateTaxEstimationsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->taxEstimate !== null) {
    // handle response
}
```
### Example Usage: default

<!-- UsageSnippet language="php" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateTaxEstimateTaxEstimationsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    taxEstimateCreate: new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateCreate(
        externalId: 'txn-1001',
        date: Utils\Utils::parseDateTime('2026-07-28T12:00:00Z'),
        currency: 'USD',
        customer: new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateCustomer(
            externalId: 'cust-1001',
            countryCode: 'US',
        ),
        addresses: [
            new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateAddressCreate(
                publicEstimateAddressTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicEstimateAddressTypeEnum::ShipFrom,
                city: 'Austin',
                state: 'TX',
                postalCode: '78701',
                countryCode: 'US',
            ),
        ],
        transactionItems: [],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateTaxEstimateTaxEstimationsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->taxEstimations->createTaxEstimateTaxEstimationsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->taxEstimate !== null) {
    // handle response
}
```
### Example Usage: existingProduct

<!-- UsageSnippet language="php" operationID="create_tax_estimate_tax_estimations_post" method="post" path="/tax-estimations" example="existingProduct" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateTaxEstimateTaxEstimationsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    taxEstimateCreate: new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateCreate(
        externalId: 'txn-1001',
        date: Utils\Utils::parseDateTime('2026-07-28T12:00:00Z'),
        currency: 'USD',
        addresses: [
            new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateAddressCreate(
                publicEstimateAddressTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicEstimateAddressTypeEnum::ShipTo,
                city: 'Austin',
                state: 'TX',
                postalCode: '78701',
                countryCode: 'US',
            ),
        ],
        transactionItems: [
            new \KintsugiTax\SDK\Models\Tenanted\TaxEstimateItemCreate(
                externalId: 'item-1',
                externalProductId: 'sku-1001',
                quantity: '2',
                amount: '100.00',
            ),
        ],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateTaxEstimateTaxEstimationsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->taxEstimations->createTaxEstimateTaxEstimationsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->taxEstimate !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                            | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                           | [Operations\CreateTaxEstimateTaxEstimationsPostRequest](../../Models/Operations/CreateTaxEstimateTaxEstimationsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                   | The request object to use for the request.                                                                                                           |
| `security`                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreateTaxEstimateTaxEstimationsPostSecurity](../../Models/tenanted/CreateTaxEstimateTaxEstimationsPostSecurity.md) | :heavy_check_mark:                                                                                                                                   | The security requirements to use for the request.                                                                                                    |

### Response

**[?Operations\CreateTaxEstimateTaxEstimationsPostResponse](../../Models/Operations/CreateTaxEstimateTaxEstimationsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |