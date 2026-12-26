# Exemptions

## Overview

### Available Operations

* [list](#list) - Get exemptions
* [create](#create) - Create exemption
* [listPartialCertificateTypesV1ExemptionsPartialCertificateTypesGet](#listpartialcertificatetypesv1exemptionspartialcertificatetypesget) - List partial certificate types
* [getById](#getbyid) - Get exemption by id
* [uploadCertificate](#uploadcertificate) - Upload exemption certificate

## list

Retrieve a list of exemptions based on filters.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_exemptions_v1_exemptions_get" method="get" path="/v1/exemptions" -->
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

$request = new Operations\GetExemptionsV1ExemptionsGetRequest(
    searchQuery: 'John',
    statusIn: 'ACTIVE,INACTIVE,EXPIRED',
    countryCode: [
        'U',
        'S',
    ],
    jurisdiction: 'CA',
    startDate: LocalDate::parse('2024-01-01'),
    endDate: LocalDate::parse('2024-01-01'),
    customerId: 'cust_1234',
    transactionId: 'trans_1234',
    connectionIdIn: 'conn_abc123,conn_def456',
    orderBy: 'end_date,FEIN,sales_tax_id,status',
    xOrganizationId: 'org_12345',
);

$response = $sdk->exemptions->list(
    request: $request
);

if ($response->fastapiPaginationDefaultPageExemptionRead2 !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                        | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                       | [Operations\GetExemptionsV1ExemptionsGetRequest](../../Models/Operations/GetExemptionsV1ExemptionsGetRequest.md) | :heavy_check_mark:                                                                                               | The request object to use for the request.                                                                       |

### Response

**[?Operations\GetExemptionsV1ExemptionsGetResponse](../../Models/Operations/GetExemptionsV1ExemptionsGetResponse.md)**

### Errors

| Error Type                                                                      | Status Code                                                                     | Content Type                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 401                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\BackendSrcExemptionsResponsesValidationErrorResponse | 422                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 500                                                                             | application/json                                                                |
| Errors\APIException                                                             | 4XX, 5XX                                                                        | \*/\*                                                                           |

## create

The Create Exemption API allows you to create a new exemption record.
    This includes defining details such as exemption type, jurisdiction,
    Country, State, validity dates, etc.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_exemption_v1_exemptions_post" method="post" path="/v1/exemptions" -->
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

$v1ExemptionCreate = new \KintsugiTax\SDK\Models\V1\V1ExemptionCreate(
    exemptionType: \KintsugiTax\SDK\Models\V1\ExemptionType::Wholesale,
    jurisdiction: 'CA',
    countryCode: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
    startDate: LocalDate::parse('2024-01-01'),
    endDate: LocalDate::parse('2026-01-01'),
    customerId: 'cust_001',
    transactionId: 'txn_123',
    reseller: true,
    fein: '12-3456789',
    salesTaxId: 'ST-98765',
    exemptionStatus: \KintsugiTax\SDK\Models\V1\ExemptionStatus::Active,
);

$response = $sdk->exemptions->create(
    v1ExemptionCreate: $v1ExemptionCreate,
    xOrganizationId: 'org_12345'

);

if ($response->backendSrcExemptionsSerializersExemptionRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                            | Type                                                                                 | Required                                                                             | Description                                                                          | Example                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `v1ExemptionCreate`                                                                  | [\KintsugiTax\SDK\Models\V1\V1ExemptionCreate](../../Models/v1/V1ExemptionCreate.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |                                                                                      |
| `xOrganizationId`                                                                    | *string*                                                                             | :heavy_check_mark:                                                                   | The unique identifier for the organization making the request                        | org_12345                                                                            |

### Response

**[?Operations\CreateExemptionV1ExemptionsPostResponse](../../Models/Operations/CreateExemptionV1ExemptionsPostResponse.md)**

### Errors

| Error Type                                                                      | Status Code                                                                     | Content Type                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 401                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\BackendSrcExemptionsResponsesValidationErrorResponse | 422                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 500                                                                             | application/json                                                                |
| Errors\APIException                                                             | 4XX, 5XX                                                                        | \*/\*                                                                           |

## listPartialCertificateTypesV1ExemptionsPartialCertificateTypesGet

Certificate forms a partial exemption may use. Pass jurisdiction to limit the list to that state.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_partial_certificate_types_v1_exemptions_partial_certificate_types_get" method="get" path="/v1/exemptions/partial-certificate-types" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->exemptions->listPartialCertificateTypesV1ExemptionsPartialCertificateTypesGet(
    jurisdiction: 'CA',
    xOrganizationId: 'org_12345'

);

if ($response->responseListPartialCertificateTypesV1ExemptionsPartialCertificateTypesGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                         | Type                                                              | Required                                                          | Description                                                       | Example                                                           |
| ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| `jurisdiction`                                                    | *?string*                                                         | :heavy_minus_sign:                                                | Jurisdiction code. Only forms for this jurisdiction are returned. | CA                                                                |
| `xOrganizationId`                                                 | *string*                                                          | :heavy_check_mark:                                                | The unique identifier for the organization making the request     | org_12345                                                         |

### Response

**[?Operations\ListPartialCertificateTypesV1ExemptionsPartialCertificateTypesGetResponse](../../Models/Operations/ListPartialCertificateTypesV1ExemptionsPartialCertificateTypesGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getById

The Get Exemption By ID API retrieves a specific exemption record by
    its unique ID. This API is useful for retrieving detailed information
    about a particular exemption, including its associated
    customer, organisation id, status, etc.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_exemption_by_id_v1_exemptions__exemption_id__get" method="get" path="/v1/exemptions/{exemption_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->exemptions->getById(
    exemptionId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->backendSrcExemptionsSchemasExemptionExemptionRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `exemptionId`                                                 | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the exemption being retrieved.      |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetExemptionByIdV1ExemptionsExemptionIdGetResponse](../../Models/Operations/GetExemptionByIdV1ExemptionsExemptionIdGetResponse.md)**

### Errors

| Error Type                                                                      | Status Code                                                                     | Content Type                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 404                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\BackendSrcExemptionsResponsesValidationErrorResponse | 422                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 500                                                                             | application/json                                                                |
| Errors\APIException                                                             | 4XX, 5XX                                                                        | \*/\*                                                                           |

## uploadCertificate

The Upload Exemption Certificate API allows you
    to upload a file attachment (e.g., exemption certificate) for a specific exemption.
    This is primarily used to associate supporting documents with an exemption record
    to ensure compliance and facilitate verification.

### Example Usage

<!-- UsageSnippet language="php" operationID="upload_exemption_certificate_v1_exemptions__exemption_id__attachments_post" method="post" path="/v1/exemptions/{exemption_id}/attachments" -->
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

$bodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost = new \KintsugiTax\SDK\Models\V1\BodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost(
    file: new V1\BodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPostFile(
        fileName: 'example.file',
        content: file_get_contents('example.file');,
    ),
);

$response = $sdk->exemptions->uploadCertificate(
    exemptionId: '<id>',
    bodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost: $bodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost,
    xOrganizationId: 'org_12345'

);

if ($response->attachmentRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                  | Type                                                                                                                                                                                       | Required                                                                                                                                                                                   | Description                                                                                                                                                                                | Example                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `exemptionId`                                                                                                                                                                              | *string*                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                         | The unique identifier for the exemption to which the attachment will be associated.                                                                                                        |                                                                                                                                                                                            |
| `bodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost`                                                                                                                     | [\KintsugiTax\SDK\Models\V1\BodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost](../../Models/v1/BodyUploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPost.md) | :heavy_check_mark:                                                                                                                                                                         | N/A                                                                                                                                                                                        |                                                                                                                                                                                            |
| `xOrganizationId`                                                                                                                                                                          | *string*                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                         | The unique identifier for the organization making the request                                                                                                                              | org_12345                                                                                                                                                                                  |

### Response

**[?Operations\UploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPostResponse](../../Models/Operations/UploadExemptionCertificateV1ExemptionsExemptionIdAttachmentsPostResponse.md)**

### Errors

| Error Type                                                                      | Status Code                                                                     | Content Type                                                                    |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 401                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\BackendSrcExemptionsResponsesValidationErrorResponse | 422                                                                             | application/json                                                                |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                        | 500                                                                             | application/json                                                                |
| Errors\APIException                                                             | 4XX, 5XX                                                                        | \*/\*                                                                           |