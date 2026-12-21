# AddressValidation

## Overview

### Available Operations

* [search](#search) - Search
* [suggestions](#suggestions) - Suggestions

## search

This API validates and enriches address information
    submitted by the user. It ensures that the address is standardized, accurate,
    and compliant with geographical and postal standards.
    The API also adds additional fields, such as county, when possible.

### Example Usage

<!-- UsageSnippet language="php" operationID="search_v1_address_validation_search_post" method="post" path="/v1/address_validation/search" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$request = new \KintsugiTax\SDK\Models\V1\AddressBase(
    phone: '555-123-4567',
    street1: '1600 Amphitheatre Parkway',
    street2: 'Building 40',
    city: 'Mountain View',
    county: 'Santa Clara',
    state: 'CA',
    postalCode: '94043',
    country: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
    fullAddress: '1600 Amphitheatre Parkway, Mountain View, CA 94043',
);

$response = $sdk->addressValidation->search(
    request: $request
);

if ($response->response200SearchV1AddressValidationSearchPost !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                | Type                                                                     | Required                                                                 | Description                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| `$request`                                                               | [\KintsugiTax\SDK\Models\V1\AddressBase](../../Models/v1/AddressBase.md) | :heavy_check_mark:                                                       | The request object to use for the request.                               |

### Response

**[?Operations\SearchV1AddressValidationSearchPostResponse](../../Models/Operations/SearchV1AddressValidationSearchPostResponse.md)**

### Errors

| Error Type                                                                             | Status Code                                                                            | Content Type                                                                           |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 401                                                                                    | application/json                                                                       |
| \KintsugiTax\SDK\Models\V1\BackendSrcAddressValidationResponsesValidationErrorResponse | 422                                                                                    | application/json                                                                       |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 500                                                                                    | application/json                                                                       |
| Errors\APIException                                                                    | 4XX, 5XX                                                                               | \*/\*                                                                                  |

## suggestions

This API endpoint provides address suggestions based on
    partial input data. It helps users auto-complete and validate addresses efficiently
    by returning a list of suggested addresses that match the input criteria.
    This improves accuracy, increases speed, reduces errors,
    and streamlines the data entry process.

### Example Usage

<!-- UsageSnippet language="php" operationID="suggestions_v1_address_validation_suggestions_post" method="post" path="/v1/address_validation/suggestions" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$validationAddress = new \KintsugiTax\SDK\Models\V1\ValidationAddress(
    line1: '1600 Amphitheatre Parkway',
    line2: '',
    line3: '',
    city: 'Mountain View',
    state: 'CA',
    country: 'US',
    postalCode: '94043',
    id: 215,
    county: '',
);

$response = $sdk->addressValidation->suggestions(
    validationAddress: $validationAddress,
    xOrganizationId: 'org_12345'

);

if ($response->any !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                            | Type                                                                                 | Required                                                                             | Description                                                                          | Example                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `validationAddress`                                                                  | [\KintsugiTax\SDK\Models\V1\ValidationAddress](../../Models/v1/ValidationAddress.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |                                                                                      |
| `xOrganizationId`                                                                    | *string*                                                                             | :heavy_check_mark:                                                                   | The unique identifier for the organization making the request                        | org_12345                                                                            |

### Response

**[?Operations\SuggestionsV1AddressValidationSuggestionsPostResponse](../../Models/Operations/SuggestionsV1AddressValidationSuggestionsPostResponse.md)**

### Errors

| Error Type                                                                             | Status Code                                                                            | Content Type                                                                           |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 401                                                                                    | application/json                                                                       |
| \KintsugiTax\SDK\Models\V1\BackendSrcAddressValidationResponsesValidationErrorResponse | 422                                                                                    | application/json                                                                       |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 500                                                                                    | application/json                                                                       |
| Errors\APIException                                                                    | 4XX, 5XX                                                                               | \*/\*                                                                                  |