# Tenanted.Registrations

## Overview

### Available Operations

* [getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet](#getregistrationjurisdictionfieldsregistrationjurisdictionfieldsget) - Get a jurisdiction's registration form
* [listRegistrationJurisdictionsRegistrationJurisdictionsGet](#listregistrationjurisdictionsregistrationjurisdictionsget) - List registration jurisdictions
* [listRegistrationsRegistrationsGet](#listregistrationsregistrationsget) - List registrations
* [createRegistrationRegistrationsPost](#createregistrationregistrationspost) - Create a registration
* [getRegistrationRegistrationsRegistrationIdGet](#getregistrationregistrationsregistrationidget) - Get a registration by id
* [updateRegistrationRegistrationsRegistrationIdPatch](#updateregistrationregistrationsregistrationidpatch) - Update a registration
* [uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost](#uploadregistrationattachmentregistrationsregistrationidattachmentspost) - Upload an attachment for a registration
* [deregisterRegistrationRegistrationsRegistrationIdDeregisterPost](#deregisterregistrationregistrationsregistrationidderegisterpost) - Deregister a registration
* [listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet](#listregistrationosscountriesregistrationsregistrationidosscountriesget) - List a registration's OSS countries

## getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet

Return the fields a jurisdiction requires on a registration: a JSON Schema plus UI metadata for rendering the form. This is reference data shared by every organization, but a valid credential is still required. The schema's property names match the `jurisdictionSpecificFields` you send on a registration create. When the jurisdiction needs no jurisdiction-specific fields, `defaultForm` is `true`, the schema is an empty object and `metadata` is `null`. `importPreparation` says what to have ready before an import.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_registration_jurisdiction_fields_registration_jurisdiction_fields_get" method="get" path="/registration-jurisdiction-fields" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetRequest(
    countryCode: 'US',
    stateCode: 'AL',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->jurisdictionFields !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                          | Type                                                                                                                                                                                                               | Required                                                                                                                                                                                                           | Description                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                                         | [Operations\GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetRequest](../../Models/Operations/GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                 | The request object to use for the request.                                                                                                                                                                         |
| `security`                                                                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetSecurity](../../Models/tenanted/GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                 | The security requirements to use for the request.                                                                                                                                                                  |

### Response

**[?Operations\GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetResponse](../../Models/Operations/GetRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listRegistrationJurisdictionsRegistrationJurisdictionsGet

List the country/state jurisdictions your organizations hold registrations in. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` header to narrow to one. The whole set is returned in one response. `status` takes a comma-separated list and keeps only jurisdictions with a registration in one of those statuses; omit it to include every status.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_registration_jurisdictions_registration_jurisdictions_get" method="get" path="/registration-jurisdictions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest(
    status: 'REGISTERED,PROCESSING',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListRegistrationJurisdictionsRegistrationJurisdictionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->listRegistrationJurisdictionsRegistrationJurisdictionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->registrationJurisdictionList !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                        | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                       | [Operations\ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest](../../Models/Operations/ListRegistrationJurisdictionsRegistrationJurisdictionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                               | The request object to use for the request.                                                                                                                                                       |
| `security`                                                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListRegistrationJurisdictionsRegistrationJurisdictionsGetSecurity](../../Models/tenanted/ListRegistrationJurisdictionsRegistrationJurisdictionsGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                               | The security requirements to use for the request.                                                                                                                                                |

### Response

**[?Operations\ListRegistrationJurisdictionsRegistrationJurisdictionsGetResponse](../../Models/Operations/ListRegistrationJurisdictionsRegistrationJurisdictionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listRegistrationsRegistrationsGet

List tax registrations, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Every filter takes a comma-separated list and matches any of the values you send. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` or `previousCursor` to page; `hasMore` and `hasPrevious` report whether a page exists that way. Pass `sort` and `order` to order the list; omit `sort` to keep the default order. None of the sort keys is index-backed, so sorting a large organization's registrations sorts the whole matching set. A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_registrations_registrations_get" method="get" path="/registrations" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListRegistrationsRegistrationsGetRequest(
    status: 'REGISTERED,PROCESSING',
    countryCode: 'US,CA',
    stateCode: 'CA,NY',
    filingFrequency: 'MONTHLY,QUARTERLY',
    taxType: 'SALES_TAX,SALES_AND_USE_TAX',
    managedBy: 'PARTNER',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListRegistrationsRegistrationsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->listRegistrationsRegistrationsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->registrationPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                        | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                       | [Operations\ListRegistrationsRegistrationsGetRequest](../../Models/Operations/ListRegistrationsRegistrationsGetRequest.md)                       | :heavy_check_mark:                                                                                                                               | The request object to use for the request.                                                                                                       |
| `security`                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ListRegistrationsRegistrationsGetSecurity](../../Models/tenanted/ListRegistrationsRegistrationsGetSecurity.md) | :heavy_check_mark:                                                                                                                               | The security requirements to use for the request.                                                                                                |

### Response

**[?Operations\ListRegistrationsRegistrationsGetResponse](../../Models/Operations/ListRegistrationsRegistrationsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## createRegistrationRegistrationsPost

Register in one jurisdiction or record a registration you already hold. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` header to say which organization it belongs to

`registrationImportType` chooses the kind of registration. REGULAR is the default and is a direct registration identified by `countryCode` and `stateCode`. OSS is an EU One Stop Shop scheme, identified by its member state instead. SST is the single Streamlined Sales Tax registration an organization may hold, covering the member states at once

DIRECT_REQUEST asks Kintsugi to obtain a registration you do not yet hold, rather than recording one you already have. Kintsugi resolves the jurisdiction from `countryCode`, `stateCode`, `taxType` and `locality`, opens the registration in PROCESSING for its team to complete, and requires a paid plan that includes managed registrations. A free plan is refused with 403 PLAN_UPGRADE_REQUIRED. A paid plan that does not include managed registrations is refused with 403 FORBIDDEN. A direct request for a use tax jurisdiction by an organization without Use Tax is refused with 403 PLAN_UPGRADE_REQUIRED

Use `POST /registration-preflights` first to see whether an existing registration would cover it

A REGULAR or OSS create can carry the portal sign-in you already hold: `username`, `password`, `securityQuestions`, and on REGULAR a `pin`. A REGULAR create can also carry `accessCode`, `signOnId`, `thirdPartyPassword` or `cdtfaThirdPartyAccessSecurityCode` inside `jurisdictionSpecificFields`, kept only by jurisdictions that ask for them. They are write-only. Anyone who may create the registration may send them. Viewing or changing them afterwards needs the access that `PATCH /registrations/{registrationId}/credentials` needs

An SST registration is write-only on this surface. It records the organization's Streamlined Sales Tax enrollment and sign-in, and unlike a REGULAR or OSS registration it is not returned by `GET /registrations/{registrationId}` or the list

### Example Usage

<!-- UsageSnippet language="php" operationID="create_registration_registrations_post" method="post" path="/registrations" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateRegistrationRegistrationsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    requestBody: new \KintsugiTax\SDK\Models\Tenanted\SstRegistrationCreate(
        username: 'Lloyd.Oberbrunner',
        password: 'oh7Iz3pasYnmlYe',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateRegistrationRegistrationsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->createRegistrationRegistrationsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->registrationCreateResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                            | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                           | [Operations\CreateRegistrationRegistrationsPostRequest](../../Models/Operations/CreateRegistrationRegistrationsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                   | The request object to use for the request.                                                                                                           |
| `security`                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\CreateRegistrationRegistrationsPostSecurity](../../Models/tenanted/CreateRegistrationRegistrationsPostSecurity.md) | :heavy_check_mark:                                                                                                                                   | The security requirements to use for the request.                                                                                                    |

### Response

**[?Operations\CreateRegistrationRegistrationsPostResponse](../../Models/Operations/CreateRegistrationRegistrationsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getRegistrationRegistrationsRegistrationIdGet

Fetch a single tax registration by id. Searched across every organization your credential owns, so no selector is needed for a known id. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_registration_registrations__registration_id__get" method="get" path="/registrations/{registration_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetRegistrationRegistrationsRegistrationIdGetRequest(
    registrationId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetRegistrationRegistrationsRegistrationIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->getRegistrationRegistrationsRegistrationIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->registration !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                | Type                                                                                                                                                                     | Required                                                                                                                                                                 | Description                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                               | [Operations\GetRegistrationRegistrationsRegistrationIdGetRequest](../../Models/Operations/GetRegistrationRegistrationsRegistrationIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                       | The request object to use for the request.                                                                                                                               |
| `security`                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\GetRegistrationRegistrationsRegistrationIdGetSecurity](../../Models/tenanted/GetRegistrationRegistrationsRegistrationIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                                       | The security requirements to use for the request.                                                                                                                        |

### Response

**[?Operations\GetRegistrationRegistrationsRegistrationIdGetResponse](../../Models/Operations/GetRegistrationRegistrationsRegistrationIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateRegistrationRegistrationsRegistrationIdPatch

Update a registration. This is a partial update: a property you leave out is unchanged, and a date, timestamp or free-text property you send as `null` is cleared. `null` on `filingFrequency`, a boolean or another enum returns 422.

Where Kintsugi derives the first filing period, `createFilingsFrom` is recalculated when `filingFrequency` or `registrationDate` changes. Sending `createFilingsFrom` without changing either returns 400. Changing `registrationDate` to a date after the registration's saved deregistration closure date also returns 400.

Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. The jurisdiction, the lifecycle status and the sign-in credentials are not editable here: a registration cannot be moved to another jurisdiction, and the other two are separate operations.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_registration_registrations__registration_id__patch" method="patch" path="/registrations/{registration_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateRegistrationRegistrationsRegistrationIdPatchRequest(
    registrationId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    registrationUpdate: new \KintsugiTax\SDK\Models\Tenanted\RegistrationUpdate(
        registrationDate: LocalDate::parse('2026-01-01'),
        registrationEmail: 'tax@example.com',
        createFilingsFrom: LocalDate::parse('2026-01-01'),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateRegistrationRegistrationsRegistrationIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->updateRegistrationRegistrationsRegistrationIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->registration !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                          | Type                                                                                                                                                                               | Required                                                                                                                                                                           | Description                                                                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                         | [Operations\UpdateRegistrationRegistrationsRegistrationIdPatchRequest](../../Models/Operations/UpdateRegistrationRegistrationsRegistrationIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                                                 | The request object to use for the request.                                                                                                                                         |
| `security`                                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\UpdateRegistrationRegistrationsRegistrationIdPatchSecurity](../../Models/tenanted/UpdateRegistrationRegistrationsRegistrationIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                                                 | The security requirements to use for the request.                                                                                                                                  |

### Response

**[?Operations\UpdateRegistrationRegistrationsRegistrationIdPatchResponse](../../Models/Operations/UpdateRegistrationRegistrationsRegistrationIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost

Attach a file to a registration in the resolved organization, as `multipart/form-data` with the file in the `file` part. Any file type is accepted, up to 10 MB. Returns the stored attachment's metadata. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, and 413 if the file exceeds the size limit.

### Example Usage

<!-- UsageSnippet language="php" operationID="upload_registration_attachment_registrations__registration_id__attachments_post" method="post" path="/registrations/{registration_id}/attachments" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostRequest(
    registrationId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    bodyUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost: new \KintsugiTax\SDK\Models\Tenanted\BodyUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost(
        file: new Tenanted\BodyUploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostFile(
            fileName: 'example.file',
            content: file_get_contents('example.file');,
        ),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->registrationAttachment !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                  | Type                                                                                                                                                                                                                       | Required                                                                                                                                                                                                                   | Description                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                                                 | [Operations\UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostRequest](../../Models/Operations/UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                         | The request object to use for the request.                                                                                                                                                                                 |
| `security`                                                                                                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostSecurity](../../Models/tenanted/UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                         | The security requirements to use for the request.                                                                                                                                                                          |

### Response

**[?Operations\UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostResponse](../../Models/Operations/UploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 413, 422              | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## deregisterRegistrationRegistrationsRegistrationIdDeregisterPost

Begin deregistering a registration, moving it into the DEREGISTERING lifecycle status. Send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to say which organization it belongs to. The body must include `closureDate`, `reason`, and `finalReturnAcknowledged`. It may also include `requestId`, a client-minted id for this confirm attempt stored on the audit row.

Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. Returns 403 with code `partner_billing_setup_required` when a live partner-billed client still needs portfolio billing setup. Returns 409 if the registration is in a lifecycle status it cannot be deregistered from. Returns 400 if `closureDate` is before the registration date.

### Example Usage

<!-- UsageSnippet language="php" operationID="deregister_registration_registrations__registration_id__deregister_post" method="post" path="/registrations/{registration_id}/deregister" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest(
    registrationId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    deregisterRegistrationRequest: new \KintsugiTax\SDK\Models\Tenanted\DeregisterRegistrationRequest(
        closureDate: LocalDate::parse('2026-02-15'),
        publicDeregistrationReasonEnum: \KintsugiTax\SDK\Models\Tenanted\PublicDeregistrationReasonEnum::ClosingNexusInState,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->deregisterRegistrationRegistrationsRegistrationIdDeregisterPost(
    request: $request,
    security: $requestSecurity
);

if ($response->registration !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                    | Type                                                                                                                                                                                                         | Required                                                                                                                                                                                                     | Description                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                                   | [Operations\DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest](../../Models/Operations/DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                           | The request object to use for the request.                                                                                                                                                                   |
| `security`                                                                                                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostSecurity](../../Models/tenanted/DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostSecurity.md) | :heavy_check_mark:                                                                                                                                                                                           | The security requirements to use for the request.                                                                                                                                                            |

### Response

**[?Operations\DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostResponse](../../Models/Operations/DeregisterRegistrationRegistrationsRegistrationIdDeregisterPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet

List the EU member states an EU One Stop Shop registration covers. Searched across every organization your credential owns, so no selector is needed for a known id. Returns 404 if the registration does not exist or belongs to an organization your credential cannot access, so the API never confirms an id exists. A registration that is not an EU OSS scheme returns an empty list.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_registration_oss_countries_registrations__registration_id__oss_countries_get" method="get" path="/registrations/{registration_id}/oss-countries" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetRequest(
    registrationId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->registrations->listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet(
    request: $request,
    security: $requestSecurity
);

if ($response->registrationOssCountryList !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                  | Type                                                                                                                                                                                                                       | Required                                                                                                                                                                                                                   | Description                                                                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                                                 | [Operations\ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetRequest](../../Models/Operations/ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                                         | The request object to use for the request.                                                                                                                                                                                 |
| `security`                                                                                                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetSecurity](../../Models/tenanted/ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                                                         | The security requirements to use for the request.                                                                                                                                                                          |

### Response

**[?Operations\ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetResponse](../../Models/Operations/ListRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |