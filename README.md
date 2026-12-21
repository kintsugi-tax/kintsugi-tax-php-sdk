# kintsugi-tax/tax-platform-sdk

Developer-friendly & type-safe Php SDK specifically catered to leverage *kintsugi-tax/tax-platform-sdk* API.

<div align="left">
    <a href="https://www.speakeasy.com/?utm_source=kintsugi-tax/tax-platform-sdk&utm_campaign=php"><img src="https://custom-icon-badges.demolab.com/badge/-Built%20By%20Speakeasy-212015?style=for-the-badge&logoColor=FBE331&logo=speakeasy&labelColor=545454" /></a>
    <a href="https://opensource.org/licenses/MIT">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" style="width: 100px; height: 28px;" />
    </a>
</div>

<!-- Start Summary [summary] -->
## Summary

Kintsugi Customer and Tenanted APIs: Publicly documented Kintsugi Customer API and Tenanted API operations. Customer operations follow developer-docs openapi/customer-endpoints.json. Tenanted operations follow openapi/tenanted-endpoints.json after excluding partner-only operations. Do not edit by hand.
<!-- End Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [kintsugi-tax/tax-platform-sdk](#kintsugi-taxtax-platform-sdk)
  * [SDK Installation](#sdk-installation)
  * [SDK Example Usage](#sdk-example-usage)
  * [Authentication](#authentication)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
* [Development](#development)
  * [Maturity](#maturity)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK relies on [Composer](https://getcomposer.org/) to manage its dependencies.

To install the SDK and add it as a dependency to an existing `composer.json` file:
```bash
composer require "kintsugi-tax/tax-platform-sdk"
```
<!-- End SDK Installation [installation] -->

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Example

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
<!-- End SDK Example Usage [usage] -->

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name             | Type   | Scheme  |
| ---------------- | ------ | ------- |
| `v1APIKeyHeader` | apiKey | API key |

To authenticate with the API the `v1APIKeyHeader` parameter must be set when initializing the SDK. For example:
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

### Per-Operation Security Schemes

Some operations in this SDK require the security scheme to be specified at the request level. For example:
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
        street1: '123 Main St',
        street2: 'Suite 400',
        city: 'San Francisco',
        county: 'San Francisco County',
        state: 'CA',
        postalCode: '94107',
        countryCode: 'US',
        fullAddress: '123 Main St, San Francisco, CA 94107, US',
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
<!-- End Authentication [security] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [AddressValidation](docs/sdks/addressvalidation/README.md)

* [search](docs/sdks/addressvalidation/README.md#search) - Search
* [suggestions](docs/sdks/addressvalidation/README.md#suggestions) - Suggestions

### [CustomerTaxRegistration](docs/sdks/customertaxregistration/README.md)

* [upsertCustomerTaxRegistrationV1CustomersCustomerIdTaxRegistrationsPost](docs/sdks/customertaxregistration/README.md#upsertcustomertaxregistrationv1customerscustomeridtaxregistrationspost) - Upsert customer tax registration

### [Customers](docs/sdks/customers/README.md)

* [list](docs/sdks/customers/README.md#list) - Get customers
* [create](docs/sdks/customers/README.md#create) - Create customer
* [getByExternalId](docs/sdks/customers/README.md#getbyexternalid) - Get customer by external id
* [getById](docs/sdks/customers/README.md#getbyid) - Get customer by id
* [update](docs/sdks/customers/README.md#update) - Update customer
* [getTransactions](docs/sdks/customers/README.md#gettransactions) - Get transactions by customer id
* [createTransaction](docs/sdks/customers/README.md#createtransaction) - Create transaction by customer id

### [Exemptions](docs/sdks/exemptions/README.md)

* [list](docs/sdks/exemptions/README.md#list) - Get exemptions
* [create](docs/sdks/exemptions/README.md#create) - Create exemption
* [listPartialCertificateTypesV1ExemptionsPartialCertificateTypesGet](docs/sdks/exemptions/README.md#listpartialcertificatetypesv1exemptionspartialcertificatetypesget) - List partial certificate types
* [getById](docs/sdks/exemptions/README.md#getbyid) - Get exemption by id
* [uploadCertificate](docs/sdks/exemptions/README.md#uploadcertificate) - Upload exemption certificate

### [Exemptions.Attachments](docs/sdks/exemptionsattachments/README.md)

* [get](docs/sdks/exemptionsattachments/README.md#get) - Get attachments for exemption

### [Filings](docs/sdks/filings/README.md)

* [get](docs/sdks/filings/README.md#get) - Get filings
* [createBackFilingRequestV1FilingsBackFilingRequestPost](docs/sdks/filings/README.md#createbackfilingrequestv1filingsbackfilingrequestpost) - Create back filing request
* [getBackFilingRequestOptionsV1FilingsBackFilingRequestOptionsGet](docs/sdks/filings/README.md#getbackfilingrequestoptionsv1filingsbackfilingrequestoptionsget) - Get back filing request options
* [getCurrentBackFilingTermsV1FilingsBackFilingTermsCurrentGet](docs/sdks/filings/README.md#getcurrentbackfilingtermsv1filingsbackfilingtermscurrentget) - Get current back filing terms
* [getByRegistrationId](docs/sdks/filings/README.md#getbyregistrationid) - Get filings by registration id
* [getById](docs/sdks/filings/README.md#getbyid) - Get filing by id
* [approveFilingV1FilingsFilingIdApprovePut](docs/sdks/filings/README.md#approvefilingv1filingsfilingidapproveput) - Approve filing

### [Nexus](docs/sdks/nexus/README.md)

* [list](docs/sdks/nexus/README.md#list) - Get nexus for org
* [listPhysical](docs/sdks/nexus/README.md#listphysical) - Get physical nexus
* [createPhysical](docs/sdks/nexus/README.md#createphysical) - Create physical nexus
* [getPhysicalNexusCategoriesV1NexusPhysicalNexusCategoriesGet](docs/sdks/nexus/README.md#getphysicalnexuscategoriesv1nexusphysicalnexuscategoriesget) - Get physical nexus categories
* [delete](docs/sdks/nexus/README.md#delete) - Delete physical nexus
* [updatePhysical](docs/sdks/nexus/README.md#updatephysical) - Update physical nexus
* [getNexusDetailsForIdV1NexusNexusIdGet](docs/sdks/nexus/README.md#getnexusdetailsforidv1nexusnexusidget) - Get nexus details for id

### [Products](docs/sdks/products/README.md)

* [getProductsV1ProductsGet](docs/sdks/products/README.md#getproductsv1productsget) - Get products
* [createProductV1ProductsPost](docs/sdks/products/README.md#createproductv1productspost) - Create product
* [getProductCategoriesV1ProductsCategoriesGet](docs/sdks/products/README.md#getproductcategoriesv1productscategoriesget) - Get product categories
* [get](docs/sdks/products/README.md#get) - Get product by id
* [update](docs/sdks/products/README.md#update) - Update product

### [Registrations](docs/sdks/registrations/README.md)

* [list](docs/sdks/registrations/README.md#list) - Get registrations
* [create](docs/sdks/registrations/README.md#create) - Create registration
* [getJurisdictionSpecificFieldsV1RegistrationsJurisdictionSpecificFieldsGet](docs/sdks/registrations/README.md#getjurisdictionspecificfieldsv1registrationsjurisdictionspecificfieldsget) - Get jurisdiction specific fields
* [listRegistrationJurisdictionsV1RegistrationsJurisdictionsGet](docs/sdks/registrations/README.md#listregistrationjurisdictionsv1registrationsjurisdictionsget) - List registration jurisdictions
* [getById](docs/sdks/registrations/README.md#getbyid) - Get registration by id
* [update](docs/sdks/registrations/README.md#update) - Update registration
* [uploadRegistrationAttachmentV1RegistrationsRegistrationIdAttachmentsPost](docs/sdks/registrations/README.md#uploadregistrationattachmentv1registrationsregistrationidattachmentspost) - Upload registration attachment
* [deregister](docs/sdks/registrations/README.md#deregister) - Deregister registration
* [getOssCountriesForRegistrationV1RegistrationsRegistrationIdOssCountriesGet](docs/sdks/registrations/README.md#getosscountriesforregistrationv1registrationsregistrationidosscountriesget) - Get oss countries for registration

### [TaxEstimation](docs/sdks/taxestimation/README.md)

* [estimate](docs/sdks/taxestimation/README.md#estimate) - Estimate tax

### [Tenanted.Addresses](docs/sdks/addresses/README.md)

* [suggestAddressesAddressesSuggestionsPost](docs/sdks/addresses/README.md#suggestaddressesaddressessuggestionspost) - Suggest addresses for a partial input
* [validateAddressAddressesValidatePost](docs/sdks/addresses/README.md#validateaddressaddressesvalidatepost) - Validate and enrich an address

### [Tenanted.ApiKeys](docs/sdks/apikeys/README.md)

* [listApiKeysApiKeysGet](docs/sdks/apikeys/README.md#listapikeysapikeysget) - List API keys
* [createApiKey](docs/sdks/apikeys/README.md#createapikey) - Create an API key
* [updateApiKeyApiKeysApiKeyIdPatch](docs/sdks/apikeys/README.md#updateapikeyapikeysapikeyidpatch) - Update an API key
* [deleteApiKey](docs/sdks/apikeys/README.md#deleteapikey) - Revoke an API key

### [Tenanted.Attachments](docs/sdks/tenantedattachments/README.md)

* [listAttachmentsAttachmentsGet](docs/sdks/tenantedattachments/README.md#listattachmentsattachmentsget) - List attachments for a related entity

### [Tenanted.Connections](docs/sdks/connections/README.md)

* [listConnectionsConnectionsGet](docs/sdks/connections/README.md#listconnectionsconnectionsget) - List connections
* [enableTaxCollectionConnectionsConnIdEnableTaxCollectionPost](docs/sdks/connections/README.md#enabletaxcollectionconnectionsconnidenabletaxcollectionpost) - Enable tax collection on a connection

### [Tenanted.Credits](docs/sdks/credits/README.md)

* [listCreditsCreditsGet](docs/sdks/credits/README.md#listcreditscreditsget) - List credits
* [createCreditCreditsPost](docs/sdks/credits/README.md#createcreditcreditspost) - Create a credit

### [Tenanted.Customers](docs/sdks/tenantedcustomers/README.md)

* [createCustomerCustomersPost](docs/sdks/tenantedcustomers/README.md#createcustomercustomerspost) - Create a customer
* [listCustomersCustomersGet](docs/sdks/tenantedcustomers/README.md#listcustomerscustomersget) - List customers
* [getCustomerCustomersCustomerIdGet](docs/sdks/tenantedcustomers/README.md#getcustomercustomerscustomeridget) - Get a customer by id
* [updateCustomerCustomersCustomerIdPatch](docs/sdks/tenantedcustomers/README.md#updatecustomercustomerscustomeridpatch) - Update a customer
* [archiveCustomerCustomersCustomerIdDelete](docs/sdks/tenantedcustomers/README.md#archivecustomercustomerscustomeriddelete) - Archive a customer
* [upsertCustomerTaxRegistrationCustomersCustomerIdTaxRegistrationsPost](docs/sdks/tenantedcustomers/README.md#upsertcustomertaxregistrationcustomerscustomeridtaxregistrationspost) - Upsert a customer tax registration by tax id

### [Tenanted.ExemptionRequests](docs/sdks/exemptionrequests/README.md)

* [createExemptionRequestExemptionRequestsPost](docs/sdks/exemptionrequests/README.md#createexemptionrequestexemptionrequestspost) - Create an exemption request
* [listExemptionRequestsExemptionRequestsGet](docs/sdks/exemptionrequests/README.md#listexemptionrequestsexemptionrequestsget) - List exemption requests
* [listExemptionRequestCertificatesExemptionRequestsRequestIdCertificatesGet](docs/sdks/exemptionrequests/README.md#listexemptionrequestcertificatesexemptionrequestsrequestidcertificatesget) - List an exemption request's certificates
* [resendExemptionRequestExemptionRequestsRequestIdResendPost](docs/sdks/exemptionrequests/README.md#resendexemptionrequestexemptionrequestsrequestidresendpost) - Resend an exemption request's upload link

### [Tenanted.Exemptions](docs/sdks/tenantedexemptions/README.md)

* [createExemptionExemptionsPost](docs/sdks/tenantedexemptions/README.md#createexemptionexemptionspost) - Create an exemption
* [listExemptionsExemptionsGet](docs/sdks/tenantedexemptions/README.md#listexemptionsexemptionsget) - List exemptions
* [getExemptionExemptionsExemptionIdGet](docs/sdks/tenantedexemptions/README.md#getexemptionexemptionsexemptionidget) - Get an exemption by id
* [updateExemptionExemptionsExemptionIdPatch](docs/sdks/tenantedexemptions/README.md#updateexemptionexemptionsexemptionidpatch) - Update an exemption
* [archiveExemptionExemptionsExemptionIdDelete](docs/sdks/tenantedexemptions/README.md#archiveexemptionexemptionsexemptioniddelete) - Archive an exemption
* [uploadExemptionCertificateExemptionsExemptionIdCertificatesPost](docs/sdks/tenantedexemptions/README.md#uploadexemptioncertificateexemptionsexemptionidcertificatespost) - Upload an exemption certificate
* [downloadExemptionCertificateExemptionsExemptionIdCertificatesCertificateIdGet](docs/sdks/tenantedexemptions/README.md#downloadexemptioncertificateexemptionsexemptionidcertificatescertificateidget) - Download an exemption certificate

### [Tenanted.Filings](docs/sdks/tenantedfilings/README.md)

* [listFilingsFilingsGet](docs/sdks/tenantedfilings/README.md#listfilingsfilingsget) - List filings
* [createBackFilingRequestFilingsBackFilingRequestPost](docs/sdks/tenantedfilings/README.md#createbackfilingrequestfilingsbackfilingrequestpost) - Request back-filings
* [getBackFilingRequestOptionsFilingsBackFilingRequestOptionsGet](docs/sdks/tenantedfilings/README.md#getbackfilingrequestoptionsfilingsbackfilingrequestoptionsget) - List back-filing request options
* [getBackFilingTermsFilingsBackFilingTermsCurrentGet](docs/sdks/tenantedfilings/README.md#getbackfilingtermsfilingsbackfilingtermscurrentget) - Get the current back-filing terms
* [getFilingsSummaryFilingsSummaryGet](docs/sdks/tenantedfilings/README.md#getfilingssummaryfilingssummaryget) - Summarize filings
* [getFilingFilingsFilingIdGet](docs/sdks/tenantedfilings/README.md#getfilingfilingsfilingidget) - Get a filing by id
* [approveFilingFilingsFilingIdApprovePost](docs/sdks/tenantedfilings/README.md#approvefilingfilingsfilingidapprovepost) - Approve a filing
* [getPaymentInstructionsFilingsFilingIdPaymentInstructionsGet](docs/sdks/tenantedfilings/README.md#getpaymentinstructionsfilingsfilingidpaymentinstructionsget) - Get a filing's payment instructions

### [Tenanted.Imports](docs/sdks/imports/README.md)

* [getImportTemplateImportsTemplateGet](docs/sdks/imports/README.md#getimporttemplateimportstemplateget) - Download a CSV import template
* [validateImportImportsValidatePost](docs/sdks/imports/README.md#validateimportimportsvalidatepost) - Validate a CSV file
* [getImportImportsImportIdGet](docs/sdks/imports/README.md#getimportimportsimportidget) - Get an import by id
* [getImportErrorFileImportsImportIdErrorFileGet](docs/sdks/imports/README.md#getimporterrorfileimportsimportiderrorfileget) - Get a download link for an import's error artifact
* [ingestImportImportsImportIdIngestPost](docs/sdks/imports/README.md#ingestimportimportsimportidingestpost) - Import the validated rows

### [Tenanted.Nexus](docs/sdks/tenantednexus/README.md)

* [listNexus](docs/sdks/tenantednexus/README.md#listnexus) - List nexus determinations
* [getNexusNexusNexusIdGet](docs/sdks/tenantednexus/README.md#getnexusnexusnexusidget) - Get a nexus determination

### [Tenanted.Organizations](docs/sdks/organizations/README.md)

* [getOrganizationDetails](docs/sdks/organizations/README.md#getorganizationdetails) - Get organization details
* [patchOrganizationDetails](docs/sdks/organizations/README.md#patchorganizationdetails) - Update organization details
* [listOrganizations](docs/sdks/organizations/README.md#listorganizations) - List organizations

### [Tenanted.PhysicalNexus](docs/sdks/physicalnexus/README.md)

* [listPhysicalNexus](docs/sdks/physicalnexus/README.md#listphysicalnexus) - List physical presences
* [createPhysicalNexus](docs/sdks/physicalnexus/README.md#createphysicalnexus) - Record a physical presence
* [listPhysicalNexusCategories](docs/sdks/physicalnexus/README.md#listphysicalnexuscategories) - List the physical presence category catalog
* [getPhysicalNexusPhysicalNexusPhysicalNexusIdGet](docs/sdks/physicalnexus/README.md#getphysicalnexusphysicalnexusphysicalnexusidget) - Get a physical presence
* [updatePhysicalNexusPhysicalNexusPhysicalNexusIdPatch](docs/sdks/physicalnexus/README.md#updatephysicalnexusphysicalnexusphysicalnexusidpatch) - Update a physical presence
* [deletePhysicalNexusPhysicalNexusPhysicalNexusIdDelete](docs/sdks/physicalnexus/README.md#deletephysicalnexusphysicalnexusphysicalnexusiddelete) - Delete a physical presence

### [Tenanted.Products](docs/sdks/tenantedproducts/README.md)

* [createProductProductsPost](docs/sdks/tenantedproducts/README.md#createproductproductspost) - Create a product
* [listProductsProductsGet](docs/sdks/tenantedproducts/README.md#listproductsproductsget) - List products
* [bulkApproveProductsProductsBulkApprovePost](docs/sdks/tenantedproducts/README.md#bulkapproveproductsproductsbulkapprovepost) - Approve partially-approved products in bulk
* [listProductCategoriesProductsCategoriesGet](docs/sdks/tenantedproducts/README.md#listproductcategoriesproductscategoriesget) - List the product category catalog
* [getProductProductsProductIdGet](docs/sdks/tenantedproducts/README.md#getproductproductsproductidget) - Get a product by id
* [updateProductProductsProductIdPatch](docs/sdks/tenantedproducts/README.md#updateproductproductsproductidpatch) - Update a product
* [archiveProductProductsProductIdDelete](docs/sdks/tenantedproducts/README.md#archiveproductproductsproductiddelete) - Archive a product

### [Tenanted.Registrations](docs/sdks/tenantedregistrations/README.md)

* [getRegistrationJurisdictionFieldsRegistrationJurisdictionFieldsGet](docs/sdks/tenantedregistrations/README.md#getregistrationjurisdictionfieldsregistrationjurisdictionfieldsget) - Get a jurisdiction's registration form
* [listRegistrationJurisdictionsRegistrationJurisdictionsGet](docs/sdks/tenantedregistrations/README.md#listregistrationjurisdictionsregistrationjurisdictionsget) - List registration jurisdictions
* [listRegistrationsRegistrationsGet](docs/sdks/tenantedregistrations/README.md#listregistrationsregistrationsget) - List registrations
* [createRegistrationRegistrationsPost](docs/sdks/tenantedregistrations/README.md#createregistrationregistrationspost) - Create a registration
* [getRegistrationRegistrationsRegistrationIdGet](docs/sdks/tenantedregistrations/README.md#getregistrationregistrationsregistrationidget) - Get a registration by id
* [updateRegistrationRegistrationsRegistrationIdPatch](docs/sdks/tenantedregistrations/README.md#updateregistrationregistrationsregistrationidpatch) - Update a registration
* [uploadRegistrationAttachmentRegistrationsRegistrationIdAttachmentsPost](docs/sdks/tenantedregistrations/README.md#uploadregistrationattachmentregistrationsregistrationidattachmentspost) - Upload an attachment for a registration
* [deregisterRegistrationRegistrationsRegistrationIdDeregisterPost](docs/sdks/tenantedregistrations/README.md#deregisterregistrationregistrationsregistrationidderegisterpost) - Deregister a registration
* [listRegistrationOssCountriesRegistrationsRegistrationIdOssCountriesGet](docs/sdks/tenantedregistrations/README.md#listregistrationosscountriesregistrationsregistrationidosscountriesget) - List a registration's OSS countries

### [Tenanted.TaxEstimations](docs/sdks/taxestimations/README.md)

* [createTaxEstimateTaxEstimationsPost](docs/sdks/taxestimations/README.md#createtaxestimatetaxestimationspost) - Estimate tax on a transaction

### [Tenanted.Transactions](docs/sdks/tenantedtransactions/README.md)

* [createTransactionTransactionsPost](docs/sdks/tenantedtransactions/README.md#createtransactiontransactionspost) - Create a transaction
* [listTransactionsTransactionsGet](docs/sdks/tenantedtransactions/README.md#listtransactionstransactionsget) - List transactions
* [archiveTransactionTransactionsArchivePost](docs/sdks/tenantedtransactions/README.md#archivetransactiontransactionsarchivepost) - Archive a transaction
* [listTransactionsByFilingTransactionsFilingsFilingIdGet](docs/sdks/tenantedtransactions/README.md#listtransactionsbyfilingtransactionsfilingsfilingidget) - List a filing's transactions
* [getTransactionTransactionsTransactionIdGet](docs/sdks/tenantedtransactions/README.md#gettransactiontransactionstransactionidget) - Get a transaction by id
* [updateTransactionTransactionsTransactionIdPut](docs/sdks/tenantedtransactions/README.md#updatetransactiontransactionstransactionidput) - Update a transaction
* [updateCreditNoteTransactionsTransactionIdPatch](docs/sdks/tenantedtransactions/README.md#updatecreditnotetransactionstransactionidpatch) - Update a credit note
* [getRelatedTransactionsTransactionsTransactionIdRelatedGet](docs/sdks/tenantedtransactions/README.md#getrelatedtransactionstransactionstransactionidrelatedget) - List related transactions
* [setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch](docs/sdks/tenantedtransactions/README.md#settransactiontaxonlytransactionstransactionidtaxonlypatch) - Mark or unmark a transaction as tax-only

### [Tenanted.Users](docs/sdks/users/README.md)

* [listUsersUsersGet](docs/sdks/users/README.md#listusersusersget) - List organization users

### [Transactions](docs/sdks/transactions/README.md)

* [list](docs/sdks/transactions/README.md#list) - Get transactions
* [create](docs/sdks/transactions/README.md#create) - Create transaction
* [archiveTransactionByIdV1TransactionsArchivePost](docs/sdks/transactions/README.md#archivetransactionbyidv1transactionsarchivepost) - Archive transaction by id
* [getByExternalId](docs/sdks/transactions/README.md#getbyexternalid) - Get transaction by external id
* [getByFilingId](docs/sdks/transactions/README.md#getbyfilingid) - Get transactions by filing id
* [createCreditNote](docs/sdks/transactions/README.md#createcreditnote) - Create credit note by transaction id
* [updateCreditNote](docs/sdks/transactions/README.md#updatecreditnote) - Update credit note by transaction id
* [get](docs/sdks/transactions/README.md#get) - Get transaction by id
* [update](docs/sdks/transactions/README.md#update) - Update transaction
* [setTransactionTaxOnlyV1TransactionsTransactionIdTaxOnlyPost](docs/sdks/transactions/README.md#settransactiontaxonlyv1transactionstransactionidtaxonlypost) - Set transaction tax only

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Error Handling [errors] -->
## Error Handling

Handling errors in this SDK should largely match your expectations. All operations return a response object or throw an exception.

By default an API error will raise a `Errors\APIException` exception, which has the following properties:

| Property       | Type                                    | Description           |
|----------------|-----------------------------------------|-----------------------|
| `$message`     | *string*                                | The error message     |
| `$statusCode`  | *int*                                   | The HTTP status code  |
| `$rawResponse` | *?\Psr\Http\Message\ResponseInterface*  | The raw HTTP response |
| `$body`        | *string*                                | The response content  |

When custom error responses are specified for an operation, the SDK may also throw their associated exception. You can refer to respective *Errors* tables in SDK docs for more details on possible exception types for each operation. For example, the `search` method throws the following exceptions:

| Error Type                                                                             | Status Code | Content Type     |
| -------------------------------------------------------------------------------------- | ----------- | ---------------- |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 401         | application/json |
| \KintsugiTax\SDK\Models\V1\BackendSrcAddressValidationResponsesValidationErrorResponse | 422         | application/json |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                               | 500         | application/json |
| Errors\APIException                                                                    | 4XX, 5XX    | \*/\*            |

### Example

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

try {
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
} catch (\KintsugiTax\SDK\Models\V1\ErrorResponseThrowable $e) {
    // handle $e->$container data
    throw $e;
} catch (\KintsugiTax\SDK\Models\V1\BackendSrcAddressValidationResponsesValidationErrorResponseThrowable $e) {
    // handle $e->$container data
    throw $e;
} catch (\KintsugiTax\SDK\Models\V1\ErrorResponseThrowable $e) {
    // handle $e->$container data
    throw $e;
} catch (Errors\APIException $e) {
    // handle default exception
    throw $e;
}
```
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Override Server URL Per-Client

The default server can be overridden globally using the `setServerUrl(string $serverUrl)` builder method when initializing the SDK client instance. For example:
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;

$sdk = SDK\SDK::builder()
    ->setServerURL('https://api.trykintsugi.com')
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
<!-- End Server Selection [server] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

# Development

## Maturity

This SDK is in beta, and there may be breaking changes between versions without a major version update. Therefore, we recommend pinning usage
to a specific package version. This way, you can install the same version each time without breaking changes unless you are intentionally
looking for the latest version.

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation. 
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release. 

### SDK Created by [Speakeasy](https://www.speakeasy.com/?utm_source=kintsugi-tax/tax-platform-sdk&utm_campaign=php)
