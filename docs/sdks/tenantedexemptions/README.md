# Tenanted.Exemptions

## Overview

### Available Operations

* [createExemptionExemptionsPost](#createexemptionexemptionspost) - Create an exemption
* [listExemptionsExemptionsGet](#listexemptionsexemptionsget) - List exemptions
* [getExemptionExemptionsExemptionIdGet](#getexemptionexemptionsexemptionidget) - Get an exemption by id
* [updateExemptionExemptionsExemptionIdPatch](#updateexemptionexemptionsexemptionidpatch) - Update an exemption
* [archiveExemptionExemptionsExemptionIdDelete](#archiveexemptionexemptionsexemptioniddelete) - Archive an exemption
* [uploadExemptionCertificateExemptionsExemptionIdCertificatesPost](#uploadexemptioncertificateexemptionsexemptionidcertificatespost) - Upload an exemption certificate
* [downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet](#downloadexemptioncertificateexemptionsexemptionidcertificatescertificateidget) - Download an exemption certificate

## createExemptionExemptionsPost

Create an exemption in the resolved organization. `customerId` is required and must belong to that organization; so must `transactionId` when you send one. `source` is not accepted on the body: an exemption created through this API is always recorded with source API. ARCHIVED is not an accepted `status` here; an archived exemption is absent from every read on this API.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_exemption_exemptions_post" method="post" path="/exemptions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateExemptionExemptionsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    exemptionCreate: new \KintsugiTax\SDK\Models\Tenanted\ExemptionCreate(
        publicExemptionTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicExemptionTypeEnum::Customer,
        jurisdictionUsePercent: '25.00',
        startDate: LocalDate::parse('2026-01-01'),
        endDate: LocalDate::parse('2026-12-31'),
        countryCode: 'US',
        jurisdiction: 'CA',
        fein: '12-3456789',
        salesTaxId: 'ST-98765',
        customerId: 'cust_2mNpQr7Ls8f3k',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateExemptionExemptionsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->createExemptionExemptionsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->exemption !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                               | [Operations\CreateExemptionExemptionsPostRequest](../../Models/Operations/CreateExemptionExemptionsPostRequest.md)                       | :heavy_check_mark:                                                                                                                       | The request object to use for the request.                                                                                               |
| `security`                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\CreateExemptionExemptionsPostSecurity](../../Models/tenanted/CreateExemptionExemptionsPostSecurity.md) | :heavy_check_mark:                                                                                                                       | The security requirements to use for the request.                                                                                        |

### Response

**[?Operations\CreateExemptionExemptionsPostResponse](../../Models/Operations/CreateExemptionExemptionsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listExemptionsExemptionsGet

List exemptions, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Filter to one customer's exemptions with `customerId`, and to a country, jurisdiction, validity start or end date, connection, or a customer name / email substring with the matching parameter. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. `sort=customerName` orders by the owning customer's name. Pass `expand=customer` to embed the owning customer's `companyName` and `customerName` under `customer` on each row. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` or `previousCursor` to page; `hasMore` and `hasPrevious` report whether a page exists that way. Archived exemptions are excluded. A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page. `expand` does not affect which exemptions are returned, so a cursor stays valid whether or not you pass it.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_exemptions_exemptions_get" method="get" path="/exemptions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListExemptionsExemptionsGetRequest(
    status: 'ACTIVE,EXPIRED',
    exemptionType: 'customer,wholesale',
    country: 'US,CA',
    jurisdiction: 'CA',
    startDate: LocalDate::parse('2026-01-01'),
    endDate: LocalDate::parse('2026-12-31'),
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListExemptionsExemptionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->listExemptionsExemptionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->exemptionPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                           | [Operations\ListExemptionsExemptionsGetRequest](../../Models/Operations/ListExemptionsExemptionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                   | The request object to use for the request.                                                                                           |
| `security`                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\ListExemptionsExemptionsGetSecurity](../../Models/tenanted/ListExemptionsExemptionsGetSecurity.md) | :heavy_check_mark:                                                                                                                   | The security requirements to use for the request.                                                                                    |

### Response

**[?Operations\ListExemptionsExemptionsGetResponse](../../Models/Operations/ListExemptionsExemptionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getExemptionExemptionsExemptionIdGet

Fetch a single exemption by id. Searched across every organization your credential owns, so no selector is needed for a known id. Pass `expand=customer` to embed the owning customer's `companyName` and `customerName` under `customer`. Returns 404 if the exemption does not exist, is archived, or belongs to an organization your credential cannot access, so the API never confirms an id exists.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_exemption_exemptions__exemption_id__get" method="get" path="/exemptions/{exemption_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetExemptionExemptionsExemptionIdGetRequest(
    exemptionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetExemptionExemptionsExemptionIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->getExemptionExemptionsExemptionIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->exemption !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                              | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                             | [Operations\GetExemptionExemptionsExemptionIdGetRequest](../../Models/Operations/GetExemptionExemptionsExemptionIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                     | The request object to use for the request.                                                                                                             |
| `security`                                                                                                                                             | [\KintsugiTax\SDK\Models\Tenanted\GetExemptionExemptionsExemptionIdGetSecurity](../../Models/tenanted/GetExemptionExemptionsExemptionIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                     | The security requirements to use for the request.                                                                                                      |

### Response

**[?Operations\GetExemptionExemptionsExemptionIdGetResponse](../../Models/Operations/GetExemptionExemptionsExemptionIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateExemptionExemptionsExemptionIdPatch

Update an exemption in the resolved organization. Only the fields you send are applied, except `status` and `endDate`, which can also follow from other changes (see each field); send `endDate`, `fein` or `salesTaxId` as `null` to clear it. A Regular long-term MPU exemption cannot clear `endDate`. `customerId`, `exemptionType`, `countryCode` and `jurisdiction` cannot be changed, since they define which exemption this is: create a new exemption instead. Sending `reseller` as `true` on an ACTIVE exemption marks its customer a reseller, which can change the `exemptionType` of this and the customer's other active exemptions to `wholesale`. An exemption that is or becomes ACTIVE has the transactions it covers requeued for tax recalculation, which happens after this call returns.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_exemption_exemptions__exemption_id__patch" method="patch" path="/exemptions/{exemption_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateExemptionExemptionsExemptionIdPatchRequest(
    exemptionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    exemptionUpdate: new \KintsugiTax\SDK\Models\Tenanted\ExemptionUpdate(
        startDate: LocalDate::parse('2026-01-01'),
        endDate: LocalDate::parse('2026-12-31'),
        fein: '12-3456789',
        salesTaxId: 'ST-98765',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateExemptionExemptionsExemptionIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->updateExemptionExemptionsExemptionIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->exemption !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                        | Type                                                                                                                                                             | Required                                                                                                                                                         | Description                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                       | [Operations\UpdateExemptionExemptionsExemptionIdPatchRequest](../../Models/Operations/UpdateExemptionExemptionsExemptionIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                               | The request object to use for the request.                                                                                                                       |
| `security`                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\UpdateExemptionExemptionsExemptionIdPatchSecurity](../../Models/tenanted/UpdateExemptionExemptionsExemptionIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                               | The security requirements to use for the request.                                                                                                                |

### Response

**[?Operations\UpdateExemptionExemptionsExemptionIdPatchResponse](../../Models/Operations/UpdateExemptionExemptionsExemptionIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## archiveExemptionExemptionsExemptionIdDelete

Archive an exemption in the resolved organization. Archiving is a soft delete: the exemption is retained but removed from this API, so afterwards it is absent from `GET /exemptions` and returns 404 from every read and write, and it stops being applied by tax calculation. Returns 404 if the exemption does not exist, is already archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="archive_exemption_exemptions__exemption_id__delete" method="delete" path="/exemptions/{exemption_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ArchiveExemptionExemptionsExemptionIdDeleteRequest(
    exemptionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ArchiveExemptionExemptionsExemptionIdDeleteSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->archiveExemptionExemptionsExemptionIdDelete(
    request: $request,
    security: $requestSecurity
);

if ($response->statusCode === 200) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                            | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                           | [Operations\ArchiveExemptionExemptionsExemptionIdDeleteRequest](../../Models/Operations/ArchiveExemptionExemptionsExemptionIdDeleteRequest.md)                       | :heavy_check_mark:                                                                                                                                                   | The request object to use for the request.                                                                                                                           |
| `security`                                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\ArchiveExemptionExemptionsExemptionIdDeleteSecurity](../../Models/tenanted/ArchiveExemptionExemptionsExemptionIdDeleteSecurity.md) | :heavy_check_mark:                                                                                                                                                   | The security requirements to use for the request.                                                                                                                    |

### Response

**[?Operations\ArchiveExemptionExemptionsExemptionIdDeleteResponse](../../Models/Operations/ArchiveExemptionExemptionsExemptionIdDeleteResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## uploadExemptionCertificateExemptionsExemptionIdCertificatesPost

Attach a certificate document to an exemption in the resolved organization, as `multipart/form-data` with the file in the `file` part. The file must be a PDF and at most 10 MB. Returns the stored certificate's metadata; fetch its bytes with `GET /exemptions/{exemptionId}/certificates/{certificateId}`. Returns 404 if the exemption does not exist, is archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="upload_exemption_certificate_exemptions__exemption_id__certificates_post" method="post" path="/exemptions/{exemption_id}/certificates" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UploadExemptionCertificateExemptionsExemptionIdCertificatesPostRequest(
    exemptionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    bodyUploadExemptionCertificateExemptionsExemptionIdCertificatesPost: new \KintsugiTax\SDK\Models\Tenanted\BodyUploadExemptionCertificateExemptionsExemptionIdCertificatesPost(
        file: new Tenanted\BodyUploadExemptionCertificateExemptionsExemptionIdCertificatesPostFile(
            fileName: 'example.file',
            content: file_get_contents('example.file');,
        ),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UploadExemptionCertificateExemptionsExemptionIdCertificatesPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->uploadExemptionCertificateExemptionsExemptionIdCertificatesPost(
    request: $request,
    security: $requestSecurity
);

if ($response->exemptionCertificate !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                    | Type                                                                                                                                                                                                         | Required                                                                                                                                                                                                     | Description                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                                   | [Operations\UploadExemptionCertificateExemptionsExemptionIdCertificatesPostRequest](../../Models/Operations/UploadExemptionCertificateExemptionsExemptionIdCertificatesPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                           | The request object to use for the request.                                                                                                                                                                   |
| `security`                                                                                                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\UploadExemptionCertificateExemptionsExemptionIdCertificatesPostSecurity](../../Models/tenanted/UploadExemptionCertificateExemptionsExemptionIdCertificatesPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                           | The security requirements to use for the request.                                                                                                                                                            |

### Response

**[?Operations\UploadExemptionCertificateExemptionsExemptionIdCertificatesPostResponse](../../Models/Operations/UploadExemptionCertificateExemptionsExemptionIdCertificatesPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 413, 422              | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet

Return a certificate's metadata and a short-lived URL to download its bytes. Searched across every organization your credential owns, so no selector is needed for a known id. Fetch `downloadUrl` directly with a GET; it expires after `expiresInSeconds`. Returns 404 if the exemption or the certificate does not exist, is archived, or belongs to an organization your credential cannot access, or if the certificate is not attached to this exemption.

### Example Usage

<!-- UsageSnippet language="php" operationID="download_exemption_certificate_exemptions__exemption_id__certificates__certificate_id__get" method="get" path="/exemptions/{exemption_id}/certificates/{certificate_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetRequest(
    exemptionId: '<id>',
    certificateId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->exemptions->downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->exemptionCertificateDownload !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                                | Type                                                                                                                                                                                                                                     | Required                                                                                                                                                                                                                                 | Description                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                                                               | [Operations\DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetRequest](../../Models/Operations/DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                                       | The request object to use for the request.                                                                                                                                                                                               |
| `security`                                                                                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetSecurity](../../Models/tenanted/DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                                       | The security requirements to use for the request.                                                                                                                                                                                        |

### Response

**[?Operations\DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetResponse](../../Models/Operations/DownloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |