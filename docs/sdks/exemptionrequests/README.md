# Tenanted.ExemptionRequests

## Overview

### Available Operations

* [createExemptionRequestExemptionRequestsPost](#createexemptionrequestexemptionrequestspost) - Create an exemption request
* [listExemptionRequestsExemptionRequestsGet](#listexemptionrequestsexemptionrequestsget) - List exemption requests
* [listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet](#listexemptionrequestcertificatesexemptionrequestsrequestidcertificatesget) - List an exemption request's certificates
* [resendExemptionRequestExemptionRequestsRequestIdResendPost](#resendexemptionrequestexemptionrequestsrequestidresendpost) - Resend an exemption request's upload link

## createExemptionRequestExemptionRequestsPost

Create an exemption-certificate request in the resolved organization and email the customer at `customerEmail` a link to upload their certificate. `customerId` links the request to a customer in that organization. Returns 403 `plan_upgrade_required` when the organization needs a paid plan, or 403 `forbidden` when its plan does not include exemption certificate management. The returned request starts in status `SENT` with every jurisdiction `PENDING_NO_SUBMISSION`.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_exemption_request_exemption_requests_post" method="post" path="/exemption-requests" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateExemptionRequestExemptionRequestsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    exemptionRequestCreate: new \KintsugiTax\SDK\Models\Tenanted\ExemptionRequestCreate(
        customerId: 'cust_2mNpQr7Ls8f3k',
        customerEmail: 'buyer@example.com',
        jurisdictions: [
            'CA',
            'NY',
        ],
        notesForCustomer: 'Please upload your resale certificate.',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateExemptionRequestExemptionRequestsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptionRequests->createExemptionRequestExemptionRequestsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->exemptionRequest !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                            | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                           | [Operations\CreateExemptionRequestExemptionRequestsPostRequest](../../Models/Operations/CreateExemptionRequestExemptionRequestsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                   | The request object to use for the request.                                                                                                                           |
| `security`                                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreateExemptionRequestExemptionRequestsPostSecurity](../../Models/tenanted/CreateExemptionRequestExemptionRequestsPostSecurity.md) | :heavy_check_mark:                                                                                                                                                   | The security requirements to use for the request.                                                                                                                    |

### Response

**[?Operations\CreateExemptionRequestExemptionRequestsPostResponse](../../Models/Operations/CreateExemptionRequestExemptionRequestsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listExemptionRequestsExemptionRequestsGet

List exemption requests, newest first. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Optional `status` filters by lifecycle status, and optional `jurisdiction` (a two-letter US state code) returns only requests that include it. Returns an empty list when there are no matching requests.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_exemption_requests_exemption_requests_get" method="get" path="/exemption-requests" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListExemptionRequestsExemptionRequestsGetRequest(
    status: 'SENT',
    jurisdiction: 'CA',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListExemptionRequestsExemptionRequestsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptionRequests->listExemptionRequestsExemptionRequestsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->responseListExemptionRequestsExemptionRequestsGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                        | Type                                                                                                                                                             | Required                                                                                                                                                         | Description                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                       | [Operations\ListExemptionRequestsExemptionRequestsGetRequest](../../Models/Operations/ListExemptionRequestsExemptionRequestsGetRequest.md)                       | :heavy_check_mark:                                                                                                                                               | The request object to use for the request.                                                                                                                       |
| `security`                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListExemptionRequestsExemptionRequestsGetSecurity](../../Models/tenanted/ListExemptionRequestsExemptionRequestsGetSecurity.md) | :heavy_check_mark:                                                                                                                                               | The security requirements to use for the request.                                                                                                                |

### Response

**[?Operations\ListExemptionRequestsExemptionRequestsGetResponse](../../Models/Operations/ListExemptionRequestsExemptionRequestsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet

List the certificates uploaded against one exemption request, newest first. Searched across every organization your credential owns, so no selector is needed for a known request. Returns an empty list when the request has no certificates, and 404 if the request does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_exemption_request_certificates_exemption_requests__request_id__certificates_get" method="get" path="/exemption-requests/{request_id}/certificates" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetRequest(
    requestId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptionRequests->listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet(
    request: $request,
    security: $requestSecurity
);

if ($response->responseListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                        | Type                                                                                                                                                                                                                             | Required                                                                                                                                                                                                                         | Description                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                                                       | [Operations\ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetRequest](../../Models/Operations/ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                               | The request object to use for the request.                                                                                                                                                                                       |
| `security`                                                                                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetSecurity](../../Models/tenanted/ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                               | The security requirements to use for the request.                                                                                                                                                                                |

### Response

**[?Operations\ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetResponse](../../Models/Operations/ListExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## resendExemptionRequestExemptionRequestsRequestIdResendPost

Mint a fresh upload link, extend it for another 60 days, email it to the customer, and return the updated request. Allowed once per request, and only while the request is partially completed; the status is unchanged. Send an optional `notesForCustomer` in the body to replace the note in the resend email (a `null` clears it); omit the body to reuse the request's stored note. Returns 409 if the request is ineligible or has already been resent, 403 `plan_upgrade_required` when the organization needs a paid plan, or 403 `forbidden` when its plan does not include exemption certificate management, and 503 if the email could not be sent (the request is left resendable).

### Example Usage

<!-- UsageSnippet language="php" operationID="resend_exemption_request_exemption_requests__request_id__resend_post" method="post" path="/exemption-requests/{request_id}/resend" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ResendExemptionRequestExemptionRequestsRequestIdResendPostRequest(
    requestId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    exemptionRequestResend: new \KintsugiTax\SDK\Models\Tenanted\ExemptionRequestResend(
        notesForCustomer: 'Reminder: please upload your resale certificate.',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ResendExemptionRequestExemptionRequestsRequestIdResendPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptionRequests->resendExemptionRequestExemptionRequestsRequestIdResendPost(
    request: $request,
    security: $requestSecurity
);

if ($response->exemptionRequest !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                          | Type                                                                                                                                                                                               | Required                                                                                                                                                                                           | Description                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                         | [Operations\ResendExemptionRequestExemptionRequestsRequestIdResendPostRequest](../../Models/Operations/ResendExemptionRequestExemptionRequestsRequestIdResendPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                 | The request object to use for the request.                                                                                                                                                         |
| `security`                                                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\ResendExemptionRequestExemptionRequestsRequestIdResendPostSecurity](../../Models/tenanted/ResendExemptionRequestExemptionRequestsRequestIdResendPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                 | The security requirements to use for the request.                                                                                                                                                  |

### Response

**[?Operations\ResendExemptionRequestExemptionRequestsRequestIdResendPostResponse](../../Models/Operations/ResendExemptionRequestExemptionRequestsRequestIdResendPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |