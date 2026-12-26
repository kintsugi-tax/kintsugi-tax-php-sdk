# Filings

## Overview

### Available Operations

* [get](#get) - Get filings
* [createBackFilingRequestV1FilingsBackFilingRequestPost](#createbackfilingrequestv1filingsbackfilingrequestpost) - Create back filing request
* [getBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGet](#getbackfilingrequestoptionsv1filingsbackfilingrequestoptionsget) - Get back filing request options
* [getCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGet](#getcurrentbackfilingtermsv1filingsbackfilingtermscurrentget) - Get current back filing terms
* [getByRegistrationId](#getbyregistrationid) - Get filings by registration id
* [getById](#getbyid) - Get filing by id
* [approveFilingV1FilingsFilingIdApprovePut](#approvefilingv1filingsfilingidapproveput) - Approve filing

## get

The Get Filings API retrieves a paginated list of filings based on
    filters such as dates, jurisdiction, Country, status, etc. This helps track
    and manage tax filings efficiently across multiple jurisdictions.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_filings_v1_filings_get" method="get" path="/v1/filings" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$request = new Operations\GetFilingsV1FilingsGetRequest(
    statusIn: 'FILED,FILING,SUBMITTED,UNFILED,PAUSED,CANCELLED,ISSUE,SKIPPED',
    startDate: LocalDate::parse('2024-01-01'),
    endDate: LocalDate::parse('2024-12-31'),
    dateFiledGte: LocalDate::parse('2024-01-01'),
    dateFiledLte: LocalDate::parse('2024-12-31'),
    orderBy: 'status,start_date,end_date,amount',
    stateCode: 'CA',
    countryCode: [
        'U',
        'S',
    ],
    filingCategoryIn: 'REGULAR',
    taxTypeIn: 'SALES_TAX,USE_TAX',
    xOrganizationId: 'org_12345',
);

$response = $sdk->filings->get(
    request: $request
);

if ($response->pageFilingRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                            | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `$request`                                                                                           | [Operations\GetFilingsV1FilingsGetRequest](../../Models/Operations/GetFilingsV1FilingsGetRequest.md) | :heavy_check_mark:                                                                                   | The request object to use for the request.                                                           |

### Response

**[?Operations\GetFilingsV1FilingsGetResponse](../../Models/Operations/GetFilingsV1FilingsGetResponse.md)**

### Errors

| Error Type                                                                   | Status Code                                                                  | Content Type                                                                 |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 401, 404                                                                     | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\BackendSrcFilingsResponsesValidationErrorResponse | 422                                                                          | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 500                                                                          | application/json                                                             |
| Errors\APIException                                                          | 4XX, 5XX                                                                     | \*/\*                                                                        |

## createBackFilingRequestV1FilingsBackFilingRequestPost

Create unapproved BACK_FILING rows for requested in-bounds periods.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_back_filing_request_v1_filings_back_filing_request_post" method="post" path="/v1/filings/back-filing-request" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$backFilingRequestCreate = new \KintsugiTax\SDK\Models\V1\BackFilingRequestCreate(
    requests: [
        new \KintsugiTax\SDK\Models\V1\BackFilingRequestRegistrationInput(
            registrationId: '<id>',
            periods: [
                new \KintsugiTax\SDK\Models\V1\BackFilingRequestPeriodInput(
                    startDate: LocalDate::parse('2026-03-03'),
                    endDate: LocalDate::parse('2026-08-19'),
                ),
            ],
        ),
    ],
);

$response = $sdk->filings->createBackFilingRequestV1FilingsBackFilingRequestPost(
    backFilingRequestCreate: $backFilingRequestCreate,
    xOrganizationId: '<id>'

);

if ($response->backFilingRequestCreateResponse !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                        | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `backFilingRequestCreate`                                                                        | [\KintsugiTax\SDK\Models\V1\BackFilingRequestCreate](../../Models/v1/BackFilingRequestCreate.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `xOrganizationId`                                                                                | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |

### Response

**[?Operations\CreateBackFilingRequestV1FilingsBackFilingRequestPostResponse](../../Models/Operations/CreateBackFilingRequestV1FilingsBackFilingRequestPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGet

Eligible US registrations and periods for a customer back-filing request.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_back_filing_request_options_v1_filings_back_filing_request_options_get" method="get" path="/v1/filings/back-filing-request/options" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->filings->getBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGet(
    xOrganizationId: 'org_12345'
);

if ($response->backFilingRequestOptionsResponse !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGetResponse](../../Models/Operations/GetBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGet

Current back filing terms shown before BACK_FILING approval.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_current_back_filing_terms_v1_filings_back_filing_terms_current_get" method="get" path="/v1/filings/back-filing-terms/current" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->filings->getCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGet(
    xOrganizationId: 'org_12345'
);

if ($response->backFilingTermsRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGetResponse](../../Models/Operations/GetCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getByRegistrationId

The Get Filings By Registration ID API
    retrieves all filings
    associated with a specific registration ID. This allows users to query detailed
    filing information tied to
    a specific registration record.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_filings_by_registration_id_v1_filings_registration__registration_id__get" method="get" path="/v1/filings/registration/{registration_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->filings->getByRegistrationId(
    registrationId: '<id>',
    page: 1,
    size: 50,
    xOrganizationId: 'org_12345'

);

if ($response->pageFilingRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                   | Type                                                                        | Required                                                                    | Description                                                                 | Example                                                                     |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `registrationId`                                                            | *string*                                                                    | :heavy_check_mark:                                                          | Unique identifier for the registration<br/>        associated with the filings. |                                                                             |
| `page`                                                                      | *?int*                                                                      | :heavy_minus_sign:                                                          | Page number                                                                 |                                                                             |
| `size`                                                                      | *?int*                                                                      | :heavy_minus_sign:                                                          | Page size                                                                   |                                                                             |
| `xOrganizationId`                                                           | *string*                                                                    | :heavy_check_mark:                                                          | The unique identifier for the organization making the request               | org_12345                                                                   |

### Response

**[?Operations\GetFilingsByRegistrationIdV1FilingsRegistrationRegistrationIdGetResponse](../../Models/Operations/GetFilingsByRegistrationIdV1FilingsRegistrationRegistrationIdGetResponse.md)**

### Errors

| Error Type                                                                   | Status Code                                                                  | Content Type                                                                 |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 401, 404                                                                     | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\BackendSrcFilingsResponsesValidationErrorResponse | 422                                                                          | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 500                                                                          | application/json                                                             |
| Errors\APIException                                                          | 4XX, 5XX                                                                     | \*/\*                                                                        |

## getById

This API retrieves detailed information about a specific
    filing using its unique identifier (filing_id).

### Example Usage

<!-- UsageSnippet language="php" operationID="get_filing_by_id_v1_filings__filing_id__get" method="get" path="/v1/filings/{filing_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->filings->getById(
    filingId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->filingDetailsRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `filingId`                                                    | *string*                                                      | :heavy_check_mark:                                            | Unique identifier for the filing to retrieve.                 |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetFilingByIdV1FilingsFilingIdGetResponse](../../Models/Operations/GetFilingByIdV1FilingsFilingIdGetResponse.md)**

### Errors

| Error Type                                                                   | Status Code                                                                  | Content Type                                                                 |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 401, 404                                                                     | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\BackendSrcFilingsResponsesValidationErrorResponse | 422                                                                          | application/json                                                             |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                     | 500                                                                          | application/json                                                             |
| Errors\APIException                                                          | 4XX, 5XX                                                                     | \*/\*                                                                        |

## approveFilingV1FilingsFilingIdApprovePut

Approve a specific filing by its ID. Returns 409 while the filing is being recalculated or updated; retry the request.

### Example Usage

<!-- UsageSnippet language="php" operationID="approve_filing_v1_filings__filing_id__approve_put" method="put" path="/v1/filings/{filing_id}/approve" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->filings->approveFilingV1FilingsFilingIdApprovePut(
    filingId: '<id>',
    xOrganizationId: 'org_12345',
    filingApproveRequest: $filingApproveRequest

);

if ($response->filingRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                   | Type                                                                                        | Required                                                                                    | Description                                                                                 | Example                                                                                     |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `filingId`                                                                                  | *string*                                                                                    | :heavy_check_mark:                                                                          | N/A                                                                                         |                                                                                             |
| `xOrganizationId`                                                                           | *string*                                                                                    | :heavy_check_mark:                                                                          | The unique identifier for the organization making the request                               | org_12345                                                                                   |
| `filingApproveRequest`                                                                      | [?\KintsugiTax\SDK\Models\V1\FilingApproveRequest](../../Models/v1/FilingApproveRequest.md) | :heavy_minus_sign:                                                                          | N/A                                                                                         |                                                                                             |

### Response

**[?Operations\ApproveFilingV1FilingsFilingIdApprovePutResponse](../../Models/Operations/ApproveFilingV1FilingsFilingIdApprovePutResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse       | 409                                            | application/json                               |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |