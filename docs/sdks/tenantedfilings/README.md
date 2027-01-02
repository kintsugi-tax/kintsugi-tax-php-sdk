# Tenanted.Filings

## Overview

### Available Operations

* [listFilingsFilingsGet](#listfilingsfilingsget) - List filings
* [createBackFilingRequestFilingsBackFilingRequestPost](#createbackfilingrequestfilingsbackfilingrequestpost) - Request back-filings
* [getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet](#getbackfilingrequestoptionsfilingsbackfilingrequestoptionsget) - List back-filing request options
* [getBackFilingTermsFilingsBackFilingTermsCurrentGet](#getbackfilingtermsfilingsbackfilingtermscurrentget) - Get the current back-filing terms
* [getFilingsSummaryFilingsSummaryGet](#getfilingssummaryfilingssummaryget) - Summarize filings
* [getFilingFilingsFilingIdGet](#getfilingfilingsfilingidget) - Get a filing by id
* [approveFilingFilingsFilingIdApprovePost](#approvefilingfilingsfilingidapprovepost) - Approve a filing
* [getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet](#getpaymentinstructionsfilingsfilingidpaymentinstructionsget) - Get a filing's payment instructions

## listFilingsFilingsGet

List filings, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Every list filter takes a comma-separated list and matches any of the values you send. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor`/`previousCursor` to page. Pass `search` to match organization name, state name or state code. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. None of the sort keys is index-backed, so sorting a large scope sorts the whole matching set. Pass `expand=salesBreakdown`, `expand=vatRecovery`, `expand=artifacts` and/or `expand=preparedReturn` to embed those buckets on each row; omitted otherwise. A cursor is only valid for the sort, the filters, the search AND the organization scope it was issued under; change any of them and start again from the first page. `expand` does not affect which filings are returned, so a cursor stays valid whether or not you pass it. Filings marked do-not-file (skipped under an organization or registration do-not-file setting) are excluded from this list and from the summary counts.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_filings_filings_get" method="get" path="/filings" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListFilingsFilingsGetRequest(
    status: 'UNFILED,FILING',
    countryCode: 'US,CA',
    stateCode: 'CA,NY',
    filingCategory: 'REGULAR,BACK_FILING',
    taxType: 'SALES_TAX',
    managedBy: 'PARTNER',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListFilingsFilingsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->listFilingsFilingsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->filingPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                               | [Operations\ListFilingsFilingsGetRequest](../../Models/Operations/ListFilingsFilingsGetRequest.md)                       | :heavy_check_mark:                                                                                                       | The request object to use for the request.                                                                               |
| `security`                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\ListFilingsFilingsGetSecurity](../../Models/tenanted/ListFilingsFilingsGetSecurity.md) | :heavy_check_mark:                                                                                                       | The security requirements to use for the request.                                                                        |

### Response

**[?Operations\ListFilingsFilingsGetResponse](../../Models/Operations/ListFilingsFilingsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## createBackFilingRequestFilingsBackFilingRequestPost

Create unapproved BACK_FILING rows for the requested registrations and periods. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization to create them in; the periods must be within the eligible options from `GET /filings/backFilingRequest/options`. Returns 404 when a registration is not visible, 400 when a requested period is invalid or out of bounds, 403 PLAN_UPGRADE_REQUIRED when the organization is on a free plan, and 403 FORBIDDEN when the organization's plan does not include managed filings.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_back_filing_request_filings_backFilingRequest_post" method="post" path="/filings/backFilingRequest" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateBackFilingRequestFilingsBackFilingRequestPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    backFilingRequestCreate: new \KintsugiTax\SDK\Models\Tenanted\BackFilingRequestCreate(
        requests: [],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateBackFilingRequestFilingsBackFilingRequestPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->createBackFilingRequestFilingsBackFilingRequestPost(
    request: $request,
    security: $requestSecurity
);

if ($response->backFilingRequestResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                            | Type                                                                                                                                                                                 | Required                                                                                                                                                                             | Description                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                           | [Operations\CreateBackFilingRequestFilingsBackFilingRequestPostRequest](../../Models/Operations/CreateBackFilingRequestFilingsBackFilingRequestPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                   | The request object to use for the request.                                                                                                                                           |
| `security`                                                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreateBackFilingRequestFilingsBackFilingRequestPostSecurity](../../Models/tenanted/CreateBackFilingRequestFilingsBackFilingRequestPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                   | The security requirements to use for the request.                                                                                                                                    |

### Response

**[?Operations\CreateBackFilingRequestFilingsBackFilingRequestPostResponse](../../Models/Operations/CreateBackFilingRequestFilingsBackFilingRequestPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet

List the registrations and open periods eligible for a customer back-filing request, across every organization your credential owns; send an `Organization-Id` selector to narrow to one. An organization with nothing eligible contributes no registrations rather than failing the read.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_back_filing_request_options_filings_backFilingRequest_options_get" method="get" path="/filings/backFilingRequest/options" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->backFilingRequestOptions !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                | Type                                                                                                                                                                                                     | Required                                                                                                                                                                                                 | Description                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                               | [Operations\GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetRequest](../../Models/Operations/GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                       | The request object to use for the request.                                                                                                                                                               |
| `security`                                                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetSecurity](../../Models/tenanted/GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                       | The security requirements to use for the request.                                                                                                                                                        |

### Response

**[?Operations\GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetResponse](../../Models/Operations/GetBackFilingRequestOptionsFilingsBackFilingRequestOptionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getBackFilingTermsFilingsBackFilingTermsCurrentGet

Return the current back-filing terms shown before approving a BACK_FILING. This is global reference data, but a valid credential is still required. Returns 404 when no terms are published.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_back_filing_terms_filings_backFilingTerms_current_get" method="get" path="/filings/backFilingTerms/current" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetBackFilingTermsFilingsBackFilingTermsCurrentGetRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetBackFilingTermsFilingsBackFilingTermsCurrentGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->getBackFilingTermsFilingsBackFilingTermsCurrentGet(
    request: $request,
    security: $requestSecurity
);

if ($response->backFilingTerms !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                          | Type                                                                                                                                                                               | Required                                                                                                                                                                           | Description                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                         | [Operations\GetBackFilingTermsFilingsBackFilingTermsCurrentGetRequest](../../Models/Operations/GetBackFilingTermsFilingsBackFilingTermsCurrentGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                 | The request object to use for the request.                                                                                                                                         |
| `security`                                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\GetBackFilingTermsFilingsBackFilingTermsCurrentGetSecurity](../../Models/tenanted/GetBackFilingTermsFilingsBackFilingTermsCurrentGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                 | The security requirements to use for the request.                                                                                                                                  |

### Response

**[?Operations\GetBackFilingTermsFilingsBackFilingTermsCurrentGetResponse](../../Models/Operations/GetBackFilingTermsFilingsBackFilingTermsCurrentGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getFilingsSummaryFilingsSummaryGet

Count filings by lifecycle status and total the scope's tax across every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. A status with no filings is omitted rather than reported as zero. Pass `managedBy` to count only the filings that one party files. For a portfolio caller, `managedBy=PARTNER` counts only the filings that one of the caller's portfolios files. A portfolio caller whose portfolios all fail the plan check gets 403 when only `PARTNER` is sent.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_filings_summary_filings_summary_get" method="get" path="/filings/summary" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetFilingsSummaryFilingsSummaryGetRequest(
    managedBy: 'PARTNER',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetFilingsSummaryFilingsSummaryGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->getFilingsSummaryFilingsSummaryGet(
    request: $request,
    security: $requestSecurity
);

if ($response->filingsSummary !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                          | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                         | [Operations\GetFilingsSummaryFilingsSummaryGetRequest](../../Models/Operations/GetFilingsSummaryFilingsSummaryGetRequest.md)                       | :heavy_check_mark:                                                                                                                                 | The request object to use for the request.                                                                                                         |
| `security`                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\GetFilingsSummaryFilingsSummaryGetSecurity](../../Models/tenanted/GetFilingsSummaryFilingsSummaryGetSecurity.md) | :heavy_check_mark:                                                                                                                                 | The security requirements to use for the request.                                                                                                  |

### Response

**[?Operations\GetFilingsSummaryFilingsSummaryGetResponse](../../Models/Operations/GetFilingsSummaryFilingsSummaryGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getFilingFilingsFilingIdGet

Fetch a single filing by id. Searched across every organization your credential owns, so no selector is needed for a known id. Pass `expand=salesBreakdown`, `expand=vatRecovery`, `expand=artifacts` and/or `expand=preparedReturn` to embed those buckets; omitted otherwise. Returns 404 if the filing does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_filing_filings__filing_id__get" method="get" path="/filings/{filing_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetFilingFilingsFilingIdGetRequest(
    filingId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetFilingFilingsFilingIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->getFilingFilingsFilingIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->filing !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                           | [Operations\GetFilingFilingsFilingIdGetRequest](../../Models/Operations/GetFilingFilingsFilingIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                   | The request object to use for the request.                                                                                           |
| `security`                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\GetFilingFilingsFilingIdGetSecurity](../../Models/tenanted/GetFilingFilingsFilingIdGetSecurity.md) | :heavy_check_mark:                                                                                                                   | The security requirements to use for the request.                                                                                    |

### Response

**[?Operations\GetFilingFilingsFilingIdGetResponse](../../Models/Operations/GetFilingFilingsFilingIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## approveFilingFilingsFilingIdApprovePost

Approve a filing, moving it into the FILING lifecycle and locking its transactions. Requires an ADMIN or OWNER credential; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization it belongs to. Approving a BACK_FILING with published terms requires `backFilingTermsId`. Pass `autoFile: true` to also turn on the organization's auto-file setting as part of the approval (applied only after it succeeds); omit it to leave the setting unchanged.

Approving a filing that is not UNFILED or PAUSED is a no-op and returns the filing unchanged. Returns 404 if the filing does not exist or belongs to an organization your credential cannot access, 403 if its jurisdiction is not enabled, 403 PLAN_UPGRADE_REQUIRED when the organization is on a free plan, 403 FORBIDDEN when the organization's plan does not include managed filings, 409 `conflict` if a filing already exists for the period, and 409 `recalculation_in_progress` while the filing is being recalculated or updated; retry that one after a moment.

### Example Usage

<!-- UsageSnippet language="php" operationID="approve_filing_filings__filing_id__approve_post" method="post" path="/filings/{filing_id}/approve" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ApproveFilingFilingsFilingIdApprovePostRequest(
    filingId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ApproveFilingFilingsFilingIdApprovePostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->approveFilingFilingsFilingIdApprovePost(
    request: $request,
    security: $requestSecurity
);

if ($response->filing !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                    | Type                                                                                                                                                         | Required                                                                                                                                                     | Description                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                   | [Operations\ApproveFilingFilingsFilingIdApprovePostRequest](../../Models/Operations/ApproveFilingFilingsFilingIdApprovePostRequest.md)                       | :heavy_check_mark:                                                                                                                                           | The request object to use for the request.                                                                                                                   |
| `security`                                                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\ApproveFilingFilingsFilingIdApprovePostSecurity](../../Models/tenanted/ApproveFilingFilingsFilingIdApprovePostSecurity.md) | :heavy_check_mark:                                                                                                                                           | The security requirements to use for the request.                                                                                                            |

### Response

**[?Operations\ApproveFilingFilingsFilingIdApprovePostResponse](../../Models/Operations/ApproveFilingFilingsFilingIdApprovePostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet

Fetch the latest payment instructions sent for a filing whose tax you pay to the tax authority yourself, with every payment receipt uploaded for the filing. Searched across every organization your credential owns, so no selector is needed for a known id. Download a receipt through `GET /attachments/{id}/download`. Returns 404 if the filing does not exist, belongs to an organization your credential cannot access, or has no payment instructions.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_payment_instructions_filings__filing_id__paymentInstructions_get" method="get" path="/filings/{filing_id}/paymentInstructions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetRequest(
    filingId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->filings->getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->filingPaymentInstructions !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                            | Type                                                                                                                                                                                                 | Required                                                                                                                                                                                             | Description                                                                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                           | [Operations\GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetRequest](../../Models/Operations/GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                   | The request object to use for the request.                                                                                                                                                           |
| `security`                                                                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetSecurity](../../Models/tenanted/GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                   | The security requirements to use for the request.                                                                                                                                                    |

### Response

**[?Operations\GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetResponse](../../Models/Operations/GetPaymentInstructionsFilingsFilingIdPaymentInstructionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |