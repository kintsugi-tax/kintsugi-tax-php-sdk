# Registrations

## Overview

### Available Operations

* [list](#list) - Get registrations
* [create](#create) - Create registration
* [getJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGet](#getjurisdictionspecificfieldsv1registrationsjurisdictionspecificfieldsget) - Get jurisdiction specific fields
* [listRegistrationJurisdictionsV1RegistrationsJurisdictionsGet](#listregistrationjurisdictionsv1registrationsjurisdictionsget) - List registration jurisdictions
* [getById](#getbyid) - Get registration by id
* [update](#update) - Update registration
* [uploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost](#uploadregistrationattachmentv1registrationsregistrationidattachmentspost) - Upload registration attachment
* [deregister](#deregister) - Deregister registration
* [getOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGet](#getosscountriesforregistrationv1registrationsregistrationidosscountriesget) - Get oss countries for registration

## list

The Get Registrations API retrieves a
    paginated list of registrations.
    This API helps in tracking and managing registrations efficiently across multiple
    jurisdictions. Stored credential fields come back masked; use the reveal parameter
    of the Get Registration By ID API to read them.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_registrations_v1_registrations_get" method="get" path="/v1/registrations" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$request = new Operations\GetRegistrationsV1RegistrationsGetRequest(
    xOrganizationId: 'org_12345',
);

$response = $sdk->registrations->list(
    request: $request
);

if ($response->pageRegistrationReadWithPassword !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                    | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                   | [Operations\GetRegistrationsV1RegistrationsGetRequest](../../Models/Operations/GetRegistrationsV1RegistrationsGetRequest.md) | :heavy_check_mark:                                                                                                           | The request object to use for the request.                                                                                   |

### Response

**[?Operations\GetRegistrationsV1RegistrationsGetResponse](../../Models/Operations/GetRegistrationsV1RegistrationsGetResponse.md)**

### Errors

| Error Type                                                                         | Status Code                                                                        | Content Type                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 401, 404                                                                           | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\BackendSrcRegistrationsResponsesValidationErrorResponse | 422                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 500                                                                                | application/json                                                                   |
| Errors\APIException                                                                | 4XX, 5XX                                                                           | \*/\*                                                                              |

## create

The Create Registration API allows users to create a new registration
    for tracking and managing tax filings efficiently across multiple jurisdictions.

### Example Usage: oss

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="oss" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\OSSRegistrationCreatePayload(
        passwordPlainText: 'oss_pass_fr',
        passwordMetadataPlainText: '{"q":"a"}',
        memberStateOfIdentificationCode: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Fr,
        imported: true,
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_alabama

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_alabama" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\AlabamaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'AL',
        stateName: 'Alabama',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'alabama_user',
        amountFees: 100,
        alabamaFields: new \KintsugiTax\SDK\Models\V1\AlabamaFields(
            alabamaRegistrationType: \KintsugiTax\SDK\Models\V1\AlabamaRegistrationType::SalesTax,
            businessName: 'Acme Corp',
            signOnId: 'acme_sign_on',
            accessCode: 'abc123',
            thirdPartyPassword: 'tp_pass',
            mfaCompleted: true,
            salesTaxId: 'ST-AL-EXAMPLE',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_arizona

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_arizona" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MississippiRegistrationPayload(
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Td,
        stateCode: '<value>',
        stateName: '<value>',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::FourMonthly,
        mississippiFields: new \KintsugiTax\SDK\Models\V1\MississippiFields(
            mississippiRegistrationType: \KintsugiTax\SDK\Models\V1\MississippiRegistrationType::SalesAndUseTax,
            businessName: '<value>',
            msStateTaxId: '<id>',
            mississippiAccountType: \KintsugiTax\SDK\Models\V1\MississippiAccountType::UseTaxLicense,
            letterId: '<id>',
        ),
    ),
    xOrganizationId: null

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_arkansas

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_arkansas" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\ArkansasRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'AR',
        stateName: 'Arkansas',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'atap_user',
        amountFees: 100,
        passwordPlainText: 'atap_password',
        arkansasFields: new \KintsugiTax\SDK\Models\V1\ArkansasFields(
            arkansasRegistrationType: \KintsugiTax\SDK\Models\V1\ArkansasRegistrationType::RemoteSeller,
            businessName: 'Acme Corp',
            arAccountId: 'AR-123456789',
            zipCode: '72201',
            lastPaymentToState: '0.00',
            mfaCompleted: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_california

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_california" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\CaliforniaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'CA',
        stateName: 'California',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'cdtfa_user',
        amountFees: 100,
        passwordPlainText: 'cdtfa_password',
        californiaFields: new \KintsugiTax\SDK\Models\V1\CaliforniaFields(
            californiaRegistrationType: \KintsugiTax\SDK\Models\V1\CaliforniaRegistrationType::RemoteSeller,
            mfaCompleted: true,
            businessName: 'Acme Corp',
            salesTaxId: 'CA-1234567890',
            cdtfaThirdPartyAccessSecurityCode: 'sec-code-example',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_connecticut

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_connecticut" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\ConnecticutRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'CT',
        stateName: 'Connecticut',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'ct_user',
        amountFees: 100,
        passwordPlainText: 'ct_password',
        connecticutFields: new \KintsugiTax\SDK\Models\V1\ConnecticutFields(
            connecticutRegistrationType: \KintsugiTax\SDK\Models\V1\ConnecticutRegistrationType::SalesTax,
            businessName: 'Test Connecticut Biz',
            ctTaxRegistrationNumber: 'CT-REG-999',
            registrationId: 'REG-123456',
            lastPaymentToState: '0.00',
            mfaCompleted: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_district_of_columbia

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_district_of_columbia" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\DistrictOfColumbiaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'DC',
        stateName: 'District of Columbia',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'mytax_dc_user',
        amountFees: 100,
        passwordPlainText: 'mytax_dc_password',
        districtOfColumbiaFields: new \KintsugiTax\SDK\Models\V1\DistrictOfColumbiaFields(
            mfaCompleted: true,
            districtOfColumbiaRegistrationType: \KintsugiTax\SDK\Models\V1\DistrictOfColumbiaRegistrationType::SalesAndUseTax,
            businessName: 'Acme Corp District of Columbia',
            dcStateTaxId: '123456789012',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_florida

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_florida" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'FL',
        stateName: 'Florida',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'florida_user',
        amountFees: 100,
        passwordPlainText: 'florida_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_TAX',
            'business_name' => 'Acme Corp Florida',
            'fl_certificate_number' => '78-8012345678-9',
            'business_partner_number' => '0001234567',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_georgia

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_georgia" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\GeorgiaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'GA',
        stateName: 'Georgia',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'gtc_user',
        amountFees: 100,
        passwordPlainText: 'gtc_password',
        georgiaFields: new \KintsugiTax\SDK\Models\V1\GeorgiaFields(
            georgiaRegistrationType: \KintsugiTax\SDK\Models\V1\GeorgiaRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Georgia',
            salesTaxId: 'GA-ST-12345',
            zipCode: '30301',
            lastPaymentToState: '0.00',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_hawaii

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_hawaii" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'HI',
        stateName: 'Hawaii',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'hawaii_user',
        amountFees: 100,
        passwordPlainText: 'hawaii_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'GENERAL_EXCISE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Hawaii',
            'sales_tax_id' => 'HI-GE-12345',
            'letter_id' => 'LTR-HI-001',
            'last_payment_to_state' => '0.00',
            'third_party_access_enabled' => true,
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_idaho

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_idaho" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\IdahoRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'ID',
        stateName: 'Idaho',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'idaho_user',
        amountFees: 100,
        passwordPlainText: 'idaho_password',
        idahoFields: new \KintsugiTax\SDK\Models\V1\IdahoFields(
            idahoRegistrationType: \KintsugiTax\SDK\Models\V1\IdahoRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Idaho',
            salesTaxId: 'ID-ST-12345',
            accessCode: 'tap-code-example',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_illinois

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_illinois" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\IllinoisRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'IL',
        stateName: 'Illinois',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'illinois_user',
        amountFees: 100,
        passwordPlainText: 'illinois_password',
        illinoisFields: new \KintsugiTax\SDK\Models\V1\IllinoisFields(
            illinoisRegistrationType: \KintsugiTax\SDK\Models\V1\IllinoisRegistrationType::SalesAndUseTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Illinois',
            illinoisAccountId: 'IL-9876543210',
            lastPaymentToState: '0.00',
            firstName: 'Jane',
            lastName: 'Smith',
            businessPhone: '217-555-9876',
            st2Activated: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_indiana

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_indiana" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\IndianaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'IN',
        stateName: 'Indiana',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'indiana_user',
        amountFees: 100,
        passwordPlainText: 'indiana_password',
        indianaFields: new \KintsugiTax\SDK\Models\V1\IndianaFields(
            mfaCompleted: true,
            businessName: 'Acme Corp Indiana',
            inStateTaxId: '1234567890',
            locationId: 'LOC-IND-01',
            salesTaxAccountNumber: 'RST-0123456789',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_iowa

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_iowa" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\IowaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'IA',
        stateName: 'Iowa',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'iowa_user',
        amountFees: 100,
        passwordPlainText: 'iowa_password',
        iowaFields: new \KintsugiTax\SDK\Models\V1\IowaFields(
            iowaRegistrationType: \KintsugiTax\SDK\Models\V1\IowaRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Iowa',
            iowaAccountType: \KintsugiTax\SDK\Models\V1\IowaAccountType::SalesTaxLicense,
            iaStateTaxPermitNumber: 'IA-PERMIT-123',
            idrNumber: '1234567890',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_kansas

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_kansas" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\KansasRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'KS',
        stateName: 'Kansas',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'kansas_user',
        amountFees: 100,
        passwordPlainText: 'kansas_password',
        kansasFields: new \KintsugiTax\SDK\Models\V1\KansasFields(
            kansasRegistrationType: \KintsugiTax\SDK\Models\V1\KansasRegistrationType::RetailersSalesTax,
            businessName: 'Acme Corp Kansas',
            ksStateTaxId: 'KS-TAX-001',
            accessCode: 'ks-access-secret',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_kentucky

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_kentucky" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'KY',
        stateName: 'Kentucky',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'kentucky_user',
        amountFees: 100,
        passwordPlainText: 'kentucky_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Kentucky',
            'ky_state_tax_id' => 'KY-12345678',
            'registered_via_sst' => false,
            'third_party_access_enabled' => true,
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_legacy

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_legacy" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'TX',
        stateName: 'Texas',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        comment: 'Registering for monthly sales tax filings',
        initialSync: false,
        amountFees: 100,
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_louisiana

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_louisiana" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'LA',
        stateName: 'Louisiana',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'louisiana_user',
        amountFees: 100,
        passwordPlainText: 'louisiana_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Louisiana',
            'la_state_tax_id' => '1234567890',
            'license_type' => 'DIRECT_MARKETER',
            'naics_code' => '454110',
            'registered_email_address' => 'louisiana@domain.com',
            'last_payment_to_state' => '0',
            'zip_code' => '70802',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_maine

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_maine" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MaineRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'ME',
        stateName: 'Maine',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'maine_user',
        amountFees: 100,
        passwordPlainText: 'maine_password',
        maineFields: new \KintsugiTax\SDK\Models\V1\MaineFields(
            mfaCompleted: true,
            businessName: 'Acme Corp Maine',
            meStateTaxId: '12345678',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_maryland

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_maryland" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MD',
        stateName: 'Maryland',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'maryland_user',
        amountFees: 100,
        passwordPlainText: 'maryland_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Maryland',
            'md_state_tax_id' => 'MD-12345678',
            'marketplace_facilitator' => false,
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_massachusetts

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_massachusetts" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MassachusettsRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MA',
        stateName: 'Massachusetts',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'massachusetts_user',
        amountFees: 100,
        passwordPlainText: 'massachusetts_password',
        massachusettsFields: new \KintsugiTax\SDK\Models\V1\MassachusettsFields(
            massachusettsRegistrationType: \KintsugiTax\SDK\Models\V1\MassachusettsRegistrationType::SalesTax,
            businessName: 'Acme Corp Massachusetts',
            maStateAccountId: 'MA-ACCT-001',
            mfaCompleted: true,
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_michigan

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_michigan" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MichiganRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MI',
        stateName: 'Michigan',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'michigan_user',
        amountFees: 100,
        passwordPlainText: 'michigan_password',
        michiganFields: new \KintsugiTax\SDK\Models\V1\MichiganFields(
            michiganRegistrationType: \KintsugiTax\SDK\Models\V1\MichiganRegistrationType::SalesTax,
            businessName: 'Acme Corp Michigan',
            miStateTaxId: 'MI-ACCT-001',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: null

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_minnesota

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_minnesota" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MinnesotaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MN',
        stateName: 'Minnesota',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'minnesota_user',
        amountFees: 100,
        passwordPlainText: 'minnesota_password',
        minnesotaFields: new \KintsugiTax\SDK\Models\V1\MinnesotaFields(
            mfaCompleted: true,
            businessName: 'Acme Corp Minnesota',
            mnStateTaxId: '1234567',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_mississippi

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_mississippi" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MississippiRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MS',
        stateName: 'Mississippi',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'mississippi_user',
        amountFees: 100,
        passwordPlainText: 'mississippi_password',
        mississippiFields: new \KintsugiTax\SDK\Models\V1\MississippiFields(
            mississippiRegistrationType: \KintsugiTax\SDK\Models\V1\MississippiRegistrationType::SalesAndUseTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Mississippi',
            msStateTaxId: '12345678',
            mississippiAccountType: \KintsugiTax\SDK\Models\V1\MississippiAccountType::SalesTaxLicense,
            letterId: 'LTR-MS-001',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_missouri

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_missouri" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\MissouriRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'MO',
        stateName: 'Missouri',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'missouri_user',
        amountFees: 100,
        passwordPlainText: 'missouri_password',
        missouriFields: new \KintsugiTax\SDK\Models\V1\MissouriFields(
            missouriRegistrationType: \KintsugiTax\SDK\Models\V1\MissouriRegistrationType::SalesTax,
            businessName: 'Acme Corp Missouri',
            moStateTaxId: 'MO-ACCT-001',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_nebraska

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_nebraska" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\NebraskaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'NE',
        stateName: 'Nebraska',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'nebraska_user',
        amountFees: 100,
        passwordPlainText: 'nebraska_password',
        nebraskaFields: new \KintsugiTax\SDK\Models\V1\NebraskaFields(
            nebraskaRegistrationType: \KintsugiTax\SDK\Models\V1\NebraskaRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Nebraska',
            neUserId: '12345678',
        ),
        pinPlainText: '12345',
    ),
    xOrganizationId: null

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_nevada

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_nevada" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'NV',
        stateName: 'Nevada',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'nevada_user',
        amountFees: 100,
        passwordPlainText: 'nevada_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Nevada',
            'nv_state_tax_id' => '12345678',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_new

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_new" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'TX',
        stateName: 'Texas',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        comment: 'Registering for monthly sales tax filings',
        initialSync: false,
        amountFees: 100,
    ),
    xOrganizationId: null

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_new_jersey

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_new_jersey" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\TennesseeRegistrationPayload(
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Sz,
        stateCode: '<value>',
        stateName: '<value>',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::SemiMonthly,
        tennesseeFields: new \KintsugiTax\SDK\Models\V1\TennesseeFields(
            tennesseeRegistrationType: \KintsugiTax\SDK\Models\V1\TennesseeRegistrationType::UseTax,
            businessName: '<value>',
            tnStateTaxId: '<id>',
            zipCode: '43158-4492',
            letterId: '<id>',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_new_mexico

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_new_mexico" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'NM',
        stateName: 'New Mexico',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'new_mexico_user',
        amountFees: 100,
        passwordPlainText: 'new_mexico_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'GROSS_RECEIPTS_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp New Mexico',
            'nm_state_tax_id' => '03-123456-001',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_new_york

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_new_york" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'NY',
        stateName: 'New York',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'new_york_user',
        amountFees: 100,
        passwordPlainText: 'new_york_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'business_name' => 'Acme Corp New York',
            'ny_state_tax_id' => '123456789',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_north_carolina

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_north_carolina" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'NC',
        stateName: 'North Carolina',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'north_carolina_user',
        amountFees: 100,
        passwordPlainText: 'north_carolina_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'business_name' => 'Acme Corp North Carolina',
            'nc_state_tax_id' => 'NC-ACCT-001',
            'contact_name' => 'Jane Smith',
            'contact_email' => 'jane.smith@example.com',
            'contact_phone' => '919-555-0100',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_north_dakota

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_north_dakota" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'ND',
        stateName: 'North Dakota',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'north_dakota_user',
        amountFees: 100,
        passwordPlainText: 'north_dakota_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp North Dakota',
            'nd_state_tax_id' => 'ND-123456',
            'letter_id' => 'L9999999999',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_ohio

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_ohio" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'OH',
        stateName: 'Ohio',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'ohio_user',
        amountFees: 100,
        passwordPlainText: 'ohio_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Ohio',
            'oh_state_tax_id' => '99-123456',
            'third_party_access_enabled' => true,
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_oklahoma

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_oklahoma" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'OK',
        stateName: 'Oklahoma',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'oklahoma_user',
        amountFees: 100,
        passwordPlainText: 'oklahoma_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Oklahoma',
            'ok_state_tax_id' => '1234567890',
            'zip_code' => '73102',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_pennsylvania

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_pennsylvania" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'PA',
        stateName: 'Pennsylvania',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'pennsylvania_user',
        amountFees: 100,
        passwordPlainText: 'pennsylvania_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Pennsylvania',
            'pa_state_tax_id' => '12345678',
            'account_type' => 'ACCOUNT_ID',
            'account_id' => '1234567890',
            'identification_type' => 'FEIN',
            'identification_number' => '12-3456789',
            'account_validation_method' => 'LETTER_ID',
            'account_validation_value' => 'L1234567890',
            'sales_and_use_account_id' => '12345678901',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_rhode_island

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_rhode_island" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'RI',
        stateName: 'Rhode Island',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'rhode_island_user',
        amountFees: 100,
        passwordPlainText: 'rhode_island_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp Rhode Island',
            'ri_state_tax_id' => 'RI-123456',
            'ri_sales_filing_id' => '123456789',
            'third_party_access_enabled' => true,
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_south_carolina

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_south_carolina" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'SC',
        stateName: 'South Carolina',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'south_carolina_user',
        amountFees: 100,
        passwordPlainText: 'south_carolina_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'RETAIL_SALES_TAX',
            'mfa_completed' => true,
            'business_name' => 'Acme Corp South Carolina',
            'sc_state_tax_id' => '12345678',
            'sc_sid' => '87654321',
            'letter_id' => 'L9999999999',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_south_dakota

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_south_dakota" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\RegistrationCreatePayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'SD',
        stateName: 'South Dakota',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'south_dakota_user',
        amountFees: 100,
        passwordPlainText: 'south_dakota_password',
        jurisdictionSpecificFields: [
            'registration_type' => 'SALES_AND_USE_TAX',
            'business_name' => 'Acme Corp South Dakota',
            'sd_state_tax_id' => '1234-5678-ST',
        ],
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_tennessee

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_tennessee" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\TennesseeRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'TN',
        stateName: 'Tennessee',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'tennessee_user',
        amountFees: 100,
        passwordPlainText: 'tennessee_password',
        tennesseeFields: new \KintsugiTax\SDK\Models\V1\TennesseeFields(
            tennesseeRegistrationType: \KintsugiTax\SDK\Models\V1\TennesseeRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Tennessee',
            tnStateTaxId: 'TN-ACCT-001',
            zipCode: '37201',
            letterId: 'L1234567890',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_texas

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_texas" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\TexasRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'TX',
        stateName: 'Texas',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'texas_user',
        amountFees: 100,
        passwordPlainText: 'texas_password',
        texasFields: new \KintsugiTax\SDK\Models\V1\TexasFields(
            texasRegistrationType: \KintsugiTax\SDK\Models\V1\TexasRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Texas',
            texasTaxpayerNumber: '12345678901',
            webfileNumber: 'RT888777',
            registeredLocationNumber: 'LOC-9',
            registeredAddress: '400 W Commerce St, Dallas TX 75208',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_utah

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_utah" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\UtahRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'UT',
        stateName: 'Utah',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'utah_user',
        amountFees: 100,
        passwordPlainText: 'utah_password',
        utahFields: new \KintsugiTax\SDK\Models\V1\UtahFields(
            utahRegistrationType: \KintsugiTax\SDK\Models\V1\UtahRegistrationType::SalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Utah',
            utStateTaxId: 'UT-9876543210',
        ),
        pinPlainText: '654321',
    ),
    xOrganizationId: null

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_vermont

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_vermont" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\VermontRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'VT',
        stateName: 'Vermont',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'vermont_user',
        amountFees: 100,
        passwordPlainText: 'vermont_password',
        vermontFields: new \KintsugiTax\SDK\Models\V1\VermontFields(
            mfaCompleted: true,
            vermontRegistrationType: \KintsugiTax\SDK\Models\V1\VermontRegistrationType::SalesTax,
            businessName: 'Acme Corp Vermont',
            vtStateTaxId: 'SUT-12345678',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_virginia

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_virginia" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\VirginiaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'VA',
        stateName: 'Virginia',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'virginia_user',
        amountFees: 100,
        passwordPlainText: 'virginia_password',
        virginiaFields: new \KintsugiTax\SDK\Models\V1\VirginiaFields(
            virginiaRegistrationType: \KintsugiTax\SDK\Models\V1\VirginiaRegistrationType::RetailSalesTax,
            mfaCompleted: true,
            businessName: 'Acme Corp Virginia',
            vaStateTaxId: '54-9876543',
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_washington

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_washington" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\WashingtonRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'WA',
        stateName: 'Washington',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'washington_user',
        amountFees: 100,
        passwordPlainText: 'washington_password',
        washingtonFields: new \KintsugiTax\SDK\Models\V1\WashingtonFields(
            mfaCompleted: true,
            businessName: 'Acme Corp Washington',
            waStateTaxId: '600123456',
            exciseAccountLinked: true,
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_west_virginia

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_west_virginia" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\WestVirginiaRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'WV',
        stateName: 'West Virginia',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'west_virginia_user',
        amountFees: 100,
        passwordPlainText: 'west_virginia_password',
        westVirginiaFields: new \KintsugiTax\SDK\Models\V1\WestVirginiaFields(
            mfaCompleted: true,
            westVirginiaRegistrationType: \KintsugiTax\SDK\Models\V1\WestVirginiaRegistrationType::SalesAndUseTax,
            businessName: 'Acme Corp West Virginia',
            wvStateTaxId: 'WV-12345678',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_wisconsin

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_wisconsin" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\WisconsinRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'WI',
        stateName: 'Wisconsin',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'wisconsin_user',
        amountFees: 100,
        passwordPlainText: 'wisconsin_password',
        wisconsinFields: new \KintsugiTax\SDK\Models\V1\WisconsinFields(
            mfaCompleted: true,
            wisconsinRegistrationType: \KintsugiTax\SDK\Models\V1\WisconsinRegistrationType::SalesAndUseTax,
            businessName: 'Acme Corp Wisconsin',
            wiStateTaxId: 'WI-12345678',
            thirdPartyAccessEnabled: true,
        ),
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: regular_wyoming

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="regular_wyoming" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\WyomingRegistrationPayload(
        registrationDate: LocalDate::parse('2025-02-01'),
        registrationEmail: 'example@domain.com',
        autoRegistered: true,
        countryCodeEnum: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
        stateCode: 'WY',
        stateName: 'Wyoming',
        filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
        username: 'wyoming_user',
        amountFees: 100,
        passwordPlainText: 'wyoming_password',
        wyomingFields: new \KintsugiTax\SDK\Models\V1\WyomingFields(
            businessName: 'Acme Corp Wyoming',
            wyStateTaxId: 'WY-ACCT-001',
        ),
        pinPlainText: 'wy-pin-1234',
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```
### Example Usage: sst

<!-- UsageSnippet language="php" operationID="create_registration_v1_registrations_post" method="post" path="/v1/registrations" example="sst" -->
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



$response = $sdk->registrations->create(
    requestBody: new \KintsugiTax\SDK\Models\V1\SSTRegistrationCreatePayload(
        passwordPlainText: 'sst_pass',
        passwordMetadataPlainText: '{"q":"a"}',
        username: 'sst_user',
    ),
    xOrganizationId: '<id>'

);

if ($response->registrationRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `requestBody`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | [\KintsugiTax\SDK\Models\V1\AlabamaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\ArizonaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\ArkansasRegistrationPayload\|\KintsugiTax\SDK\Models\V1\CaliforniaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\ConnecticutRegistrationPayload\|\KintsugiTax\SDK\Models\V1\DistrictOfColumbiaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\GeorgiaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\HawaiiRegistrationPayload\|\KintsugiTax\SDK\Models\V1\IdahoRegistrationPayload\|\KintsugiTax\SDK\Models\V1\IllinoisRegistrationPayload\|\KintsugiTax\SDK\Models\V1\IndianaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\IowaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\KansasRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MassachusettsRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MississippiRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MichiganRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MissouriRegistrationPayload\|\KintsugiTax\SDK\Models\V1\TennesseeRegistrationPayload\|\KintsugiTax\SDK\Models\V1\TexasRegistrationPayload\|\KintsugiTax\SDK\Models\V1\UtahRegistrationPayload\|\KintsugiTax\SDK\Models\V1\VermontRegistrationPayload\|\KintsugiTax\SDK\Models\V1\VirginiaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\WashingtonRegistrationPayload\|\KintsugiTax\SDK\Models\V1\WestVirginiaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\WisconsinRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MaineRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MinnesotaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\RegistrationCreatePayload\|\KintsugiTax\SDK\Models\V1\OSSRegistrationCreatePayload\|\KintsugiTax\SDK\Models\V1\SSTRegistrationCreatePayload\|\KintsugiTax\SDK\Models\V1\KentuckyRegistrationPayload\|\KintsugiTax\SDK\Models\V1\MarylandRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NebraskaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NevadaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NewJerseyRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NewMexicoRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NewYorkRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NorthDakotaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\SouthCarolinaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\OklahomaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\LouisianaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\OhioRegistrationPayload\|\KintsugiTax\SDK\Models\V1\PennsylvaniaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\RhodeIslandRegistrationPayload\|\KintsugiTax\SDK\Models\V1\SouthDakotaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\FloridaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\NorthCarolinaRegistrationPayload\|\KintsugiTax\SDK\Models\V1\WyomingRegistrationPayload](../../Models/Operations/CreateRegistration.md) | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | N/A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `xOrganizationId`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | N/A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Response

**[?Operations\CreateRegistrationV1RegistrationsPostResponse](../../Models/Operations/CreateRegistrationV1RegistrationsPostResponse.md)**

### Errors

| Error Type                                                                         | Status Code                                                                        | Content Type                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 401, 409                                                                           | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\BackendSrcRegistrationsResponsesValidationErrorResponse | 422                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 500                                                                                | application/json                                                                   |
| Errors\APIException                                                                | 4XX, 5XX                                                                           | \*/\*                                                                              |

## getJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGet

Returns the JSON Schema and UI metadata for a state-specific registration form, and the tax types that can be imported there.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_jurisdiction_specific_fields_v1_registrations_jurisdiction_specific_fields_get" method="get" path="/v1/registrations/jurisdiction-specific-fields" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->registrations->getJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGet(
    countryCode: 'MH',
    stateCode: '<value>',
    xOrganizationId: 'org_12345'

);

if ($response->customerJurisdictionSpecificFieldsResponse !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `countryCode`                                                 | *string*                                                      | :heavy_check_mark:                                            | ISO 3166-1 alpha-2 country code (e.g., US).                   |                                                               |
| `stateCode`                                                   | *string*                                                      | :heavy_check_mark:                                            | State/province code (e.g., AL, LA).                           |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGetResponse](../../Models/Operations/GetJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listRegistrationJurisdictionsV1RegistrationsJurisdictionsGet

Distinct registration jurisdictions (country + state) for filter dropdowns. Non-SST only. Default status__in matches GET /registrations (all statuses).

### Example Usage

<!-- UsageSnippet language="php" operationID="list_registration_jurisdictions_v1_registrations_jurisdictions_get" method="get" path="/v1/registrations/jurisdictions" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->registrations->listRegistrationJurisdictionsV1RegistrationsJurisdictionsGet(
    statusIn: 'REGISTERED,PROCESSING,UNREGISTERED,DEREGISTERING,DEREGISTERED,CANCELLED,VALIDATING,AWAITING_CLARIFICATION,SELF_MANAGED',
    xOrganizationId: 'org_12345'

);

if ($response->responseListRegistrationJurisdictionsV1RegistrationsJurisdictionsGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                    | Type                                                                         | Required                                                                     | Description                                                                  | Example                                                                      |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `statusIn`                                                                   | *?string*                                                                    | :heavy_minus_sign:                                                           | Filter by registration status (comma-separated); same as GET /registrations. |                                                                              |
| `xOrganizationId`                                                            | *string*                                                                     | :heavy_check_mark:                                                           | The unique identifier for the organization making the request                | org_12345                                                                    |

### Response

**[?Operations\ListRegistrationJurisdictionsV1RegistrationsJurisdictionsGetResponse](../../Models/Operations/ListRegistrationJurisdictionsV1RegistrationsJurisdictionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getById

The Get Registration By ID API retrieves a single registration record
    based on its unique identifier.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_registration_by_id_v1_registrations__registration_id__get" method="get" path="/v1/registrations/{registration_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->registrations->getById(
    registrationId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->registrationRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                                                              | Type                                                                                                                                                                                                                                                                                                                                                                   | Required                                                                                                                                                                                                                                                                                                                                                               | Description                                                                                                                                                                                                                                                                                                                                                            | Example                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `registrationId`                                                                                                                                                                                                                                                                                                                                                       | *string*                                                                                                                                                                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                     | The unique identifier of the<br/>                                registration to retrieve.                                                                                                                                                                                                                                                                             |                                                                                                                                                                                                                                                                                                                                                                        |
| `reveal`                                                                                                                                                                                                                                                                                                                                                               | *?string*                                                                                                                                                                                                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                     | Comma-separated credential fields to return decrypted. Only an Owner of the organization or a Kintsugi Portfolio user who can open it may use it. An API key counts as the user it belongs to, and a service key as the user who created it. Other callers, and automated assistant integrations, get 403. Without this parameter, credential fields come back masked. |                                                                                                                                                                                                                                                                                                                                                                        |
| `xOrganizationId`                                                                                                                                                                                                                                                                                                                                                      | *string*                                                                                                                                                                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                     | The unique identifier for the organization making the request                                                                                                                                                                                                                                                                                                          | org_12345                                                                                                                                                                                                                                                                                                                                                              |

### Response

**[?Operations\GetRegistrationByIdV1RegistrationsRegistrationIdGetResponse](../../Models/Operations/GetRegistrationByIdV1RegistrationsRegistrationIdGetResponse.md)**

### Errors

| Error Type                                                                         | Status Code                                                                        | Content Type                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 401, 403                                                                           | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\BackendSrcRegistrationsResponsesValidationErrorResponse | 422                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 500                                                                                | application/json                                                                   |
| Errors\APIException                                                                | 4XX, 5XX                                                                           | \*/\*                                                                              |

## update

The Update Registration API allows you to modify
    an existing registration using its unique registration_id. Sending a value for,
    or clearing, a credential that is already stored (username, password, security
    questions or a portal access code) needs an Owner of the organization or a
    Kintsugi Portfolio user who can open it. An API key counts as the user it belongs
    to, and a service key as the user who created it. Other callers, and automated
    assistant integrations, get 403, even when the value matches the stored one.
    Any caller who can edit the registration may fill a credential that has no
    stored value, except that a stored password also guards the username and security
    questions. A masked username sent back unchanged is ignored. A password made
    only of asterisks, the mask a read shows, gets 400. Stored credential fields in the
    response come back masked.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_registration_v1_registrations__registration_id__put" method="put" path="/v1/registrations/{registration_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$registrationUpdateAPI = new \KintsugiTax\SDK\Models\V1\RegistrationUpdateAPI(
    registrationDate: LocalDate::parse('2025-03-01'),
    registrationEmail: 'example@domain.com',
    registrationRequested: Utils\Utils::parseDateTime('2025-02-18T19:43:32.684802'),
    autoRegistered: true,
    registrationsRegime: \KintsugiTax\SDK\Models\V1\RegistrationsRegimeEnum::Standard,
    changeRegimeStatus: \KintsugiTax\SDK\Models\V1\ChangeRegimeStatusEnum::Requested,
    username: 'User Name',
    filingFrequency: \KintsugiTax\SDK\Models\V1\FilingFrequencyEnum::Monthly,
    createFilingsFrom: LocalDate::parse('2025-03-01'),
    isApproaching: false,
    comment: 'Updated registration for compliance',
    vda: false,
);

$response = $sdk->registrations->update(
    registrationId: '<id>',
    registrationUpdateAPI: $registrationUpdateAPI,
    xOrganizationId: 'org_12345'

);

if ($response->registrationRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                    | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `registrationId`                                                                             | *string*                                                                                     | :heavy_check_mark:                                                                           | The unique identifier of the registration to be updated.                                     |                                                                                              |
| `registrationUpdateAPI`                                                                      | [\KintsugiTax\SDK\Models\V1\RegistrationUpdateAPI](../../Models/v1/RegistrationUpdateAPI.md) | :heavy_check_mark:                                                                           | N/A                                                                                          |                                                                                              |
| `xOrganizationId`                                                                            | *string*                                                                                     | :heavy_check_mark:                                                                           | The unique identifier for the organization making the request                                | org_12345                                                                                    |

### Response

**[?Operations\UpdateRegistrationV1RegistrationsRegistrationIdPutResponse](../../Models/Operations/UpdateRegistrationV1RegistrationsRegistrationIdPutResponse.md)**

### Errors

| Error Type                                                                         | Status Code                                                                        | Content Type                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 401, 403                                                                           | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\BackendSrcRegistrationsResponsesValidationErrorResponse | 422                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 500                                                                                | application/json                                                                   |
| Errors\APIException                                                                | 4XX, 5XX                                                                           | \*/\*                                                                              |

## uploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost

Upload an attachment for a specific registration.

### Example Usage

<!-- UsageSnippet language="php" operationID="upload_registration_attachment_v1_registrations__registration_id__attachments_post" method="post" path="/v1/registrations/{registration_id}/attachments" -->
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

$bodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost = new \KintsugiTax\SDK\Models\V1\BodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost(
    file: new V1\BodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPostFile(
        fileName: 'example.file',
        content: file_get_contents('example.file');,
    ),
);

$response = $sdk->registrations->uploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost(
    registrationId: '<id>',
    bodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost: $bodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost,
    xOrganizationId: 'org_12345'

);

if ($response->attachment !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                                  | Type                                                                                                                                                                                                       | Required                                                                                                                                                                                                   | Description                                                                                                                                                                                                | Example                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `registrationId`                                                                                                                                                                                           | *string*                                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                         | N/A                                                                                                                                                                                                        |                                                                                                                                                                                                            |
| `bodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost`                                                                                                                             | [\KintsugiTax\SDK\Models\V1\BodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost](../../Models/v1/BodyUploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost.md) | :heavy_check_mark:                                                                                                                                                                                         | N/A                                                                                                                                                                                                        |                                                                                                                                                                                                            |
| `xOrganizationId`                                                                                                                                                                                          | *string*                                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                         | The unique identifier for the organization making the request                                                                                                                                              | org_12345                                                                                                                                                                                                  |

### Response

**[?Operations\UploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPostResponse](../../Models/Operations/UploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## deregister

Deregister an existing registration. Stored credential fields in the
    response come back masked.

### Example Usage

<!-- UsageSnippet language="php" operationID="deregister_registration_v1_registrations__registration_id__deregister_post" method="post" path="/v1/registrations/{registration_id}/deregister" -->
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

$deregisterRegistrationRequest = new \KintsugiTax\SDK\Models\V1\DeregisterRegistrationRequest(
    closureDate: LocalDate::parse('2026-01-04'),
    deregistrationReasonEnum: \KintsugiTax\SDK\Models\V1\DeregistrationReasonEnum::ClosingNexusInState,
);

$response = $sdk->registrations->deregister(
    registrationId: 'regs_123456',
    deregisterRegistrationRequest: $deregisterRegistrationRequest,
    xOrganizationId: 'org_12345'

);

if ($response->registrationRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                    | Type                                                                                                         | Required                                                                                                     | Description                                                                                                  | Example                                                                                                      |
| ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `registrationId`                                                                                             | *string*                                                                                                     | :heavy_check_mark:                                                                                           | The unique identifier of the registration to deregister.                                                     | regs_123456                                                                                                  |
| `deregisterRegistrationRequest`                                                                              | [\KintsugiTax\SDK\Models\V1\DeregisterRegistrationRequest](../../Models/v1/DeregisterRegistrationRequest.md) | :heavy_check_mark:                                                                                           | N/A                                                                                                          |                                                                                                              |
| `xOrganizationId`                                                                                            | *string*                                                                                                     | :heavy_check_mark:                                                                                           | The unique identifier for the organization making the request                                                | org_12345                                                                                                    |

### Response

**[?Operations\DeregisterRegistrationV1RegistrationsRegistrationIdDeregisterPostResponse](../../Models/Operations/DeregisterRegistrationV1RegistrationsRegistrationIdDeregisterPostResponse.md)**

### Errors

| Error Type                                                                         | Status Code                                                                        | Content Type                                                                       |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 401                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\BackendSrcRegistrationsResponsesValidationErrorResponse | 422                                                                                | application/json                                                                   |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                           | 500                                                                                | application/json                                                                   |
| Errors\APIException                                                                | 4XX, 5XX                                                                           | \*/\*                                                                              |

## getOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGet

Get all OSS countries for a specific registration. This endpoint returns
    a list of EU countries that are covered by the OSS registration.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_oss_countries_for_registration_v1_registrations__registration_id__oss_countries_get" method="get" path="/v1/registrations/{registration_id}/oss-countries" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->registrations->getOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGet(
    registrationId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->responseGetOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `registrationId`                                              | *string*                                                      | :heavy_check_mark:                                            | The unique identifier of the registration.                    |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGetResponse](../../Models/Operations/GetOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |