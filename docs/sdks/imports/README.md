# Tenanted.Imports

## Overview

### Available Operations

* [getImportTemplateImportsTemplateGet](#getimporttemplateimportstemplateget) - Download a CSV import template
* [validateImportImportsValidatePost](#validateimportimportsvalidatepost) - Validate a CSV file
* [getImportImportsImportIdGet](#getimportimportsimportidget) - Get an import by id
* [getImportErrorFileImportsImportIdErrorFileGet](#getimporterrorfileimportsimportiderrorfileget) - Get a download link for an import's error artifact
* [ingestImportImportsImportIdIngestPost](#ingestimportimportsimportidingestpost) - Import the validated rows

## getImportTemplateImportsTemplateGet

Download the standard import template with the source column pre-filled.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_import_template_imports_template_get" method="get" path="/imports/template" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetImportTemplateImportsTemplateGetRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetImportTemplateImportsTemplateGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->imports->getImportTemplateImportsTemplateGet(
    request: $request,
    security: $requestSecurity
);

if ($response->statusCode === 200) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                            | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                           | [Operations\GetImportTemplateImportsTemplateGetRequest](../../Models/Operations/GetImportTemplateImportsTemplateGetRequest.md)                       | :heavy_check_mark:                                                                                                                                   | The request object to use for the request.                                                                                                           |
| `security`                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\GetImportTemplateImportsTemplateGetSecurity](../../Models/tenanted/GetImportTemplateImportsTemplateGetSecurity.md) | :heavy_check_mark:                                                                                                                                   | The security requirements to use for the request.                                                                                                    |

### Response

**[?Operations\GetImportTemplateImportsTemplateGetResponse](../../Models/Operations/GetImportTemplateImportsTemplateGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## validateImportImportsValidatePost

Check a CSV file's contents before uploading it. Always answers 200; check `isValid` and `errors` to see whether the file passed.

### Example Usage

<!-- UsageSnippet language="php" operationID="validate_import_imports_validate_post" method="post" path="/imports/validate" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ValidateImportImportsValidatePostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    importValidateRequest: new \KintsugiTax\SDK\Models\Tenanted\ImportValidateRequest(
        fileName: 'example.file',
        data: '<value>',
        source: '<value>',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ValidateImportImportsValidatePostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->imports->validateImportImportsValidatePost(
    request: $request,
    security: $requestSecurity
);

if ($response->importValidationResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                        | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                       | [Operations\ValidateImportImportsValidatePostRequest](../../Models/Operations/ValidateImportImportsValidatePostRequest.md)                       | :heavy_check_mark:                                                                                                                               | The request object to use for the request.                                                                                                       |
| `security`                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ValidateImportImportsValidatePostSecurity](../../Models/tenanted/ValidateImportImportsValidatePostSecurity.md) | :heavy_check_mark:                                                                                                                               | The security requirements to use for the request.                                                                                                |

### Response

**[?Operations\ValidateImportImportsValidatePostResponse](../../Models/Operations/ValidateImportImportsValidatePostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getImportImportsImportIdGet

Fetch a single import by id. Returns 404 if it does not exist or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_import_imports__import_id__get" method="get" path="/imports/{import_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetImportImportsImportIdGetRequest(
    importId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetImportImportsImportIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->imports->getImportImportsImportIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->import !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                           | [Operations\GetImportImportsImportIdGetRequest](../../Models/Operations/GetImportImportsImportIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                   | The request object to use for the request.                                                                                           |
| `security`                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\GetImportImportsImportIdGetSecurity](../../Models/tenanted/GetImportImportsImportIdGetSecurity.md) | :heavy_check_mark:                                                                                                                   | The security requirements to use for the request.                                                                                    |

### Response

**[?Operations\GetImportImportsImportIdGetResponse](../../Models/Operations/GetImportImportsImportIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getImportErrorFileImportsImportIdErrorFileGet

Return download instructions for the validation or import error artifact. Pass `phase=import` for row-processing errors; validation errors are the default.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_import_error_file_imports__import_id__error_file_get" method="get" path="/imports/{import_id}/error-file" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetImportErrorFileImportsImportIdErrorFileGetRequest(
    importId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetImportErrorFileImportsImportIdErrorFileGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->imports->getImportErrorFileImportsImportIdErrorFileGet(
    request: $request,
    security: $requestSecurity
);

if ($response->importErrorFileDownload !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                | Type                                                                                                                                                                     | Required                                                                                                                                                                 | Description                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                               | [Operations\GetImportErrorFileImportsImportIdErrorFileGetRequest](../../Models/Operations/GetImportErrorFileImportsImportIdErrorFileGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                       | The request object to use for the request.                                                                                                                               |
| `security`                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\GetImportErrorFileImportsImportIdErrorFileGetSecurity](../../Models/tenanted/GetImportErrorFileImportsImportIdErrorFileGetSecurity.md) | :heavy_check_mark:                                                                                                                                                       | The security requirements to use for the request.                                                                                                                        |

### Response

**[?Operations\GetImportErrorFileImportsImportIdErrorFileGetResponse](../../Models/Operations/GetImportErrorFileImportsImportIdErrorFileGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## ingestImportImportsImportIdIngestPost

Import the rows that passed validation. `submitMode` `ALL` requires every row to have passed validation; `VALID_ONLY` imports the rows that passed and skips the rest.

### Example Usage

<!-- UsageSnippet language="php" operationID="ingest_import_imports__import_id__ingest_post" method="post" path="/imports/{import_id}/ingest" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\IngestImportImportsImportIdIngestPostRequest(
    importId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    importIngestRequest: new \KintsugiTax\SDK\Models\Tenanted\ImportIngestRequest(
        submitMode: Tenanted\Submitmode::ValidOnly,
        idempotencyKey: '<value>',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\IngestImportImportsImportIdIngestPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->imports->ingestImportImportsImportIdIngestPost(
    request: $request,
    security: $requestSecurity
);

if ($response->importIngestResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                | Type                                                                                                                                                     | Required                                                                                                                                                 | Description                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                               | [Operations\IngestImportImportsImportIdIngestPostRequest](../../Models/Operations/IngestImportImportsImportIdIngestPostRequest.md)                       | :heavy_check_mark:                                                                                                                                       | The request object to use for the request.                                                                                                               |
| `security`                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\IngestImportImportsImportIdIngestPostSecurity](../../Models/tenanted/IngestImportImportsImportIdIngestPostSecurity.md) | :heavy_check_mark:                                                                                                                                       | The security requirements to use for the request.                                                                                                        |

### Response

**[?Operations\IngestImportImportsImportIdIngestPostResponse](../../Models/Operations/IngestImportImportsImportIdIngestPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |