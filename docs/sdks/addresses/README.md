# Tenanted.Addresses

## Overview

### Available Operations

* [suggestAddressesAddressesSuggestionsPost](#suggestaddressesaddressessuggestionspost) - Suggest addresses for a partial input
* [validateAddressAddressesValidatePost](#validateaddressaddressesvalidatepost) - Validate and enrich an address

## suggestAddressesAddressesSuggestionsPost

Return a list of suggested addresses that match a partial or ambiguous input, to power address autocomplete. The list is empty when there are no matches. Returns 400 if the country is not supported, and 503 if the address validation service is temporarily unavailable.

### Example Usage

<!-- UsageSnippet language="php" operationID="suggest_addresses_addresses_suggestions_post" method="post" path="/addresses/suggestions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\SuggestAddressesAddressesSuggestionsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    addressSuggestionsRequest: new \KintsugiTax\SDK\Models\Tenanted\AddressSuggestionsRequest(
        countryCode: 'US',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\SuggestAddressesAddressesSuggestionsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->addresses->suggestAddressesAddressesSuggestionsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->responseSuggestAddressesAddressesSuggestionsPost !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                      | Type                                                                                                                                                           | Required                                                                                                                                                       | Description                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                     | [Operations\SuggestAddressesAddressesSuggestionsPostRequest](../../Models/Operations/SuggestAddressesAddressesSuggestionsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                             | The request object to use for the request.                                                                                                                     |
| `security`                                                                                                                                                     | [\KintsugiTax\SDK\Models\Tenanted\SuggestAddressesAddressesSuggestionsPostSecurity](../../Models/tenanted/SuggestAddressesAddressesSuggestionsPostSecurity.md) | :heavy_check_mark:                                                                                                                                             | The security requirements to use for the request.                                                                                                              |

### Response

**[?Operations\SuggestAddressesAddressesSuggestionsPostResponse](../../Models/Operations/SuggestAddressesAddressesSuggestionsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## validateAddressAddressesValidatePost

Validate an address and return the standardized, enriched version of it along with whether it verified and which fields were added or corrected. The address is validated against postal reference data; components such as `county` are filled in when they can be. Returns 400 if the country is not supported, and 503 if the address validation service is temporarily unavailable.

### Example Usage

<!-- UsageSnippet language="php" operationID="validate_address_addresses_validate_post" method="post" path="/addresses/validate" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ValidateAddressAddressesValidatePostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    addressValidationRequest: new \KintsugiTax\SDK\Models\Tenanted\AddressValidationRequest(
        countryCode: 'US',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ValidateAddressAddressesValidatePostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->addresses->validateAddressAddressesValidatePost(
    request: $request,
    security: $requestSecurity
);

if ($response->addressValidationResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                              | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                             | [Operations\ValidateAddressAddressesValidatePostRequest](../../Models/Operations/ValidateAddressAddressesValidatePostRequest.md)                       | :heavy_check_mark:                                                                                                                                     | The request object to use for the request.                                                                                                             |
| `security`                                                                                                                                             | [\KintsugiTax\SDK\Models\Tenanted\ValidateAddressAddressesValidatePostSecurity](../../Models/tenanted/ValidateAddressAddressesValidatePostSecurity.md) | :heavy_check_mark:                                                                                                                                     | The security requirements to use for the request.                                                                                                      |

### Response

**[?Operations\ValidateAddressAddressesValidatePostResponse](../../Models/Operations/ValidateAddressAddressesValidatePostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |