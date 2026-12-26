# Tenanted.Transactions

## Overview

### Available Operations

* [createTransactionTransactionsPost](#createtransactiontransactionspost) - Create a transaction
* [listTransactionsTransactionsGet](#listtransactionstransactionsget) - List transactions
* [archiveTransactionTransactionsArchivePost](#archivetransactiontransactionsarchivepost) - Archive a transaction
* [listTransactionsByFilingTransactionsFilingsFilingIdGet](#listtransactionsbyfilingtransactionsfilingsfilingidget) - List a filing's transactions
* [getTransactionTransactionsTransactionIdGet](#gettransactiontransactionstransactionidget) - Get a transaction by id
* [updateTransactionTransactionsTransactionIdPut](#updatetransactiontransactionstransactionidput) - Update a transaction
* [updateCreditNoteTransactionsTransactionIdPatch](#updatecreditnotetransactionstransactionidpatch) - Update a credit note
* [getRelatedTransactionsTransactionsTransactionIdRelatedGet](#getrelatedtransactionstransactionstransactionidrelatedget) - List related transactions
* [setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch](#settransactiontaxonlytransactionstransactionidtaxonlypatch) - Mark or unmark a transaction as tax-only

## createTransactionTransactionsPost

Create a transaction for the resolved organization. Accepted rather than created: tax is calculated asynchronously, so `totalTaxAmountCalculated` and the per-line `taxItems` populate shortly after this returns. `GET /transactions/{id}` can answer `404` for a short time after this returns. Once the transaction can be read, tax may still be calculating (`processingStatus` `QUEUED`); poll for the amounts rather than treating that first `404` as failure.

Set `type` to `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE` and send `originalTransactionId` to reverse a pending, committed, or partially refunded sale. The credit note inherits the original transaction's customer, addresses and source; send the line items to credit in `items`, each carrying the `externalId` of the original line. Reversing a transaction you do not own answers `404`, identical to a transaction that does not exist. Re-POSTing the same credit-note external id against the same parent returns the stored credit note (same as a successful create) rather than a conflict. The same external id against a different parent still conflicts. A credit note whose parent sale is locked by another request answers `503` with `Retry-After`; retry rather than treating it as a permanent failure.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_transaction_transactions_post" method="post" path="/transactions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateTransactionTransactionsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    transactionCreate: new \KintsugiTax\SDK\Models\Tenanted\TransactionCreate(
        externalId: 'order-1001',
        date: Utils\Utils::parseDateTime('2024-12-22T11:21:40.154Z'),
        originalTransactionId: 'tran_12345',
        publicCurrencyEnum: \KintsugiTax\SDK\Models\Tenanted\PublicCurrencyEnum::Usd,
        totalAmount: '10.00',
        addresses: [
            new \KintsugiTax\SDK\Models\Tenanted\TransactionAddressWrite(
                publicAddressTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicAddressTypeEnum::BillTo,
                countryCode: 'US',
            ),
        ],
        items: [
            new \KintsugiTax\SDK\Models\Tenanted\TransactionItemWrite(
                externalProductId: 'SKU-ABC',
                date: Utils\Utils::parseDateTime('2026-03-12T16:10:04.531Z'),
                quantity: '3',
                amount: '10.00',
                taxAmountImported: '10.00',
                taxableAmount: '10.00',
            ),
        ],
        source: Tenanted\TransactionCreateSource::Api,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateTransactionTransactionsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->createTransactionTransactionsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->transaction !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                        | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                       | [Operations\CreateTransactionTransactionsPostRequest](../../Models/Operations/CreateTransactionTransactionsPostRequest.md)                       | :heavy_check_mark:                                                                                                                               | The request object to use for the request.                                                                                                       |
| `security`                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\CreateTransactionTransactionsPostSecurity](../../Models/tenanted/CreateTransactionTransactionsPostSecurity.md) | :heavy_check_mark:                                                                                                                               | The security requirements to use for the request.                                                                                                |

### Response

**[?Operations\CreateTransactionTransactionsPostResponse](../../Models/Operations/CreateTransactionTransactionsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listTransactionsTransactionsGet

List transactions, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Archived and duplicate transactions are never returned. Filter with the query params (`countryCode`, `stateCode`, `dateFrom`, `collectedTax`, `includeRefunds`, `customerId`, and the existing list filters) and sort with `sort` / `order` (default `date` descending, so newest first). A cursor is only valid for the sort, the filters AND the organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_transactions_transactions_get" method="get" path="/transactions" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListTransactionsTransactionsGetRequest(
    status: 'COMMITTED,PENDING',
    refundStatus: 'FULLY_REFUNDED,PARTIALLY_REFUNDED',
    source: 'SHOPIFY,API',
    type: 'SALE,CREDIT_NOTE',
    addressStatus: 'VERIFIED,UNVERIFIED',
    country: 'US,CA',
    state: 'CA,NY',
    customerId: 'cust_2mNpQr7Ls8f3k',
    exempt: 'FULLY_EXEMPT,PARTIALLY_EXEMPT',
    processingStatus: 'PROCESSED,QUEUED',
    countryCode: 'US',
    stateCode: 'CA',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListTransactionsTransactionsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->listTransactionsTransactionsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->transactionPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                    | Type                                                                                                                                         | Required                                                                                                                                     | Description                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                   | [Operations\ListTransactionsTransactionsGetRequest](../../Models/Operations/ListTransactionsTransactionsGetRequest.md)                       | :heavy_check_mark:                                                                                                                           | The request object to use for the request.                                                                                                   |
| `security`                                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\ListTransactionsTransactionsGetSecurity](../../Models/tenanted/ListTransactionsTransactionsGetSecurity.md) | :heavy_check_mark:                                                                                                                           | The security requirements to use for the request.                                                                                            |

### Response

**[?Operations\ListTransactionsTransactionsGetResponse](../../Models/Operations/ListTransactionsTransactionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## archiveTransactionTransactionsArchivePost

Archive a transaction for the resolved organization. One-way: an archived transaction is excluded from every read on this API and cannot be restored, and its sales stop counting toward nexus. Archiving a transaction you do not own answers `404`, identical to one that does not exist; a locked or already-filed transaction answers `409`.

### Example Usage

<!-- UsageSnippet language="php" operationID="archive_transaction_transactions_archive_post" method="post" path="/transactions/archive" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ArchiveTransactionTransactionsArchivePostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    transactionArchiveRequest: new \KintsugiTax\SDK\Models\Tenanted\TransactionArchiveRequest(
        transactionId: 'tran_12345',
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ArchiveTransactionTransactionsArchivePostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->archiveTransactionTransactionsArchivePost(
    request: $request,
    security: $requestSecurity
);

if ($response->transactionArchiveResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                        | Type                                                                                                                                                             | Required                                                                                                                                                         | Description                                                                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                       | [Operations\ArchiveTransactionTransactionsArchivePostRequest](../../Models/Operations/ArchiveTransactionTransactionsArchivePostRequest.md)                       | :heavy_check_mark:                                                                                                                                               | The request object to use for the request.                                                                                                                       |
| `security`                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\ArchiveTransactionTransactionsArchivePostSecurity](../../Models/tenanted/ArchiveTransactionTransactionsArchivePostSecurity.md) | :heavy_check_mark:                                                                                                                                               | The security requirements to use for the request.                                                                                                                |

### Response

**[?Operations\ArchiveTransactionTransactionsArchivePostResponse](../../Models/Operations/ArchiveTransactionTransactionsArchivePostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listTransactionsByFilingTransactionsFilingsFilingIdGet

List the transactions assigned to a filing, keyset-paginated the same way as `GET /transactions`. Covers every organization your credential owns. A filing id you do not own, or that does not exist, reads as an empty page rather than `404`, matching an owned filing with no transactions.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_transactions_by_filing_transactions_filings__filing_id__get" method="get" path="/transactions/filings/{filing_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListTransactionsByFilingTransactionsFilingsFilingIdGetRequest(
    filingId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListTransactionsByFilingTransactionsFilingsFilingIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->listTransactionsByFilingTransactionsFilingsFilingIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->transactionPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                  | Type                                                                                                                                                                                       | Required                                                                                                                                                                                   | Description                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                 | [Operations\ListTransactionsByFilingTransactionsFilingsFilingIdGetRequest](../../Models/Operations/ListTransactionsByFilingTransactionsFilingsFilingIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                         | The request object to use for the request.                                                                                                                                                 |
| `security`                                                                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\ListTransactionsByFilingTransactionsFilingsFilingIdGetSecurity](../../Models/tenanted/ListTransactionsByFilingTransactionsFilingsFilingIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                         | The security requirements to use for the request.                                                                                                                                          |

### Response

**[?Operations\ListTransactionsByFilingTransactionsFilingsFilingIdGetResponse](../../Models/Operations/ListTransactionsByFilingTransactionsFilingsFilingIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getTransactionTransactionsTransactionIdGet

Fetch a single transaction by id. Searched across every organization your credential owns, so no selector is needed for a known id.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_transaction_transactions__transaction_id__get" method="get" path="/transactions/{transaction_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetTransactionTransactionsTransactionIdGetRequest(
    transactionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetTransactionTransactionsTransactionIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->getTransactionTransactionsTransactionIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->transaction !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                          | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                         | [Operations\GetTransactionTransactionsTransactionIdGetRequest](../../Models/Operations/GetTransactionTransactionsTransactionIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                 | The request object to use for the request.                                                                                                                         |
| `security`                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\GetTransactionTransactionsTransactionIdGetSecurity](../../Models/tenanted/GetTransactionTransactionsTransactionIdGetSecurity.md) | :heavy_check_mark:                                                                                                                                                 | The security requirements to use for the request.                                                                                                                  |

### Response

**[?Operations\GetTransactionTransactionsTransactionIdGetResponse](../../Models/Operations/GetTransactionTransactionsTransactionIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateTransactionTransactionsTransactionIdPut

Replace a transaction's fields. The scalar fields (`date`, `totalAmount`, `description`, `currency`, `source`, `marketplace`) and the customer are overwritten with what you send. Line items are replaced: an item is matched to a stored one by `externalId`, a new `externalId` is added, and a stored line whose `externalId` you do not send is removed. Addresses are replaced per `type`: send a `SHIP_TO` to replace the ship-to, a `BILL_TO` to replace the bill-to; a type you omit is left as it was. The transaction's `type` is preserved and cannot be changed here.

Tax is recalculated asynchronously, so `totalTaxAmountCalculated` and the per-line `taxItems` repopulate shortly after this returns.

Updating a transaction you do not own answers `404`, identical to one that does not exist. A locked or already-filed transaction answers `409`.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_transaction_transactions__transaction_id__put" method="put" path="/transactions/{transaction_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateTransactionTransactionsTransactionIdPutRequest(
    transactionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    transactionUpdate: new \KintsugiTax\SDK\Models\Tenanted\TransactionUpdate(
        externalId: 'order-1001',
        date: Utils\Utils::parseDateTime('2026-08-15T14:42:56.895Z'),
        publicCurrencyEnum: \KintsugiTax\SDK\Models\Tenanted\PublicCurrencyEnum::Usd,
        totalAmount: '10.00',
        addresses: [
            new \KintsugiTax\SDK\Models\Tenanted\TransactionAddressWrite(
                publicAddressTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicAddressTypeEnum::BillFrom,
                countryCode: 'US',
            ),
        ],
        items: [
            new \KintsugiTax\SDK\Models\Tenanted\TransactionItemWrite(
                externalProductId: 'SKU-ABC',
                date: Utils\Utils::parseDateTime('2024-08-17T22:51:53.949Z'),
                quantity: '3',
                amount: '10.00',
                taxAmountImported: '10.00',
                taxableAmount: '10.00',
            ),
        ],
        source: Tenanted\TransactionUpdateSource::Api,
        requiresExemption: new \KintsugiTax\SDK\Models\Tenanted\ExemptionSpec(
            publicExemptionTypeEnum: \KintsugiTax\SDK\Models\Tenanted\PublicExemptionTypeEnum::ReverseCharge,
            jurisdictionUsePercent: '25.00',
            startDate: LocalDate::parse('2026-01-01'),
            endDate: LocalDate::parse('2026-12-31'),
            countryCode: 'US',
            jurisdiction: 'CA',
            fein: '12-3456789',
            salesTaxId: 'ST-98765',
        ),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateTransactionTransactionsTransactionIdPutSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->updateTransactionTransactionsTransactionIdPut(
    request: $request,
    security: $requestSecurity
);

if ($response->transaction !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                | Type                                                                                                                                                                     | Required                                                                                                                                                                 | Description                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                               | [Operations\UpdateTransactionTransactionsTransactionIdPutRequest](../../Models/Operations/UpdateTransactionTransactionsTransactionIdPutRequest.md)                       | :heavy_check_mark:                                                                                                                                                       | The request object to use for the request.                                                                                                                               |
| `security`                                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\UpdateTransactionTransactionsTransactionIdPutSecurity](../../Models/tenanted/UpdateTransactionTransactionsTransactionIdPutSecurity.md) | :heavy_check_mark:                                                                                                                                                       | The security requirements to use for the request.                                                                                                                        |

### Response

**[?Operations\UpdateTransactionTransactionsTransactionIdPutResponse](../../Models/Operations/UpdateTransactionTransactionsTransactionIdPutResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateCreditNoteTransactionsTransactionIdPatch

Update an existing credit note (a transaction whose `type` is `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE`). A true partial update: every field (`externalId`, `date`, `totalAmount`, `currency`, `description`, `marketplace`, `status` and `items`) is optional, and one you omit keeps the credit note's current stored value rather than being reset to a default. `null` is not accepted on any field and answers `422`. A sent `items` list replaces every stored line: a stored line you leave out is removed, and a line you send is written as sent. An empty `items` list answers `400`; a credit note needs at least one line. Send `status` as `CANCELLED` to reverse the credit note without deleting it; omitted, it stays whatever it already is (it does NOT default to `COMMITTED`). Calling this on a transaction that is not a credit note answers `400`; on one already `CANCELLED` also answers `400`. A locked or already-filed credit note answers `409`. Updating a credit note you do not own answers `404`, identical to one that does not exist. A parent sale locked by another request answers `503` with `Retry-After`. `PUT /transactions/{transactionId}` amends an ordinary transaction; it does not accept a credit note.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_credit_note_transactions__transaction_id__patch" method="patch" path="/transactions/{transaction_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateCreditNoteTransactionsTransactionIdPatchRequest(
    transactionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    transactionCreditNoteUpdate: new \KintsugiTax\SDK\Models\Tenanted\TransactionCreditNoteUpdate(
        externalId: 'cn-1',
        publicCurrencyEnum: \KintsugiTax\SDK\Models\Tenanted\PublicCurrencyEnum::Usd,
        totalAmount: '10.00',
        items: [
            new \KintsugiTax\SDK\Models\Tenanted\TransactionItemWrite(
                externalProductId: 'SKU-ABC',
                date: Utils\Utils::parseDateTime('2026-11-26T08:13:27.588Z'),
                quantity: '3',
                amount: '10.00',
                taxAmountImported: '10.00',
                taxableAmount: '10.00',
            ),
        ],
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateCreditNoteTransactionsTransactionIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->updateCreditNoteTransactionsTransactionIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->transaction !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                  | Type                                                                                                                                                                       | Required                                                                                                                                                                   | Description                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                 | [Operations\UpdateCreditNoteTransactionsTransactionIdPatchRequest](../../Models/Operations/UpdateCreditNoteTransactionsTransactionIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                                         | The request object to use for the request.                                                                                                                                 |
| `security`                                                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\UpdateCreditNoteTransactionsTransactionIdPatchSecurity](../../Models/tenanted/UpdateCreditNoteTransactionsTransactionIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                                         | The security requirements to use for the request.                                                                                                                          |

### Response

**[?Operations\UpdateCreditNoteTransactionsTransactionIdPatchResponse](../../Models/Operations/UpdateCreditNoteTransactionsTransactionIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getRelatedTransactionsTransactionsTransactionIdRelatedGet

List the transactions related to one: the credit notes that reverse a sale, or the original sale a credit note reverses. Searched across every organization your credential owns, so no selector is needed for a known id. A transaction you do not own answers `404`, identical to one that does not exist.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_related_transactions_transactions__transaction_id__related_get" method="get" path="/transactions/{transaction_id}/related" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetRelatedTransactionsTransactionsTransactionIdRelatedGetRequest(
    transactionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetRelatedTransactionsTransactionsTransactionIdRelatedGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->getRelatedTransactionsTransactionsTransactionIdRelatedGet(
    request: $request,
    security: $requestSecurity
);

if ($response->relatedTransactions !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                        | Type                                                                                                                                                                                             | Required                                                                                                                                                                                         | Description                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                                                       | [Operations\GetRelatedTransactionsTransactionsTransactionIdRelatedGetRequest](../../Models/Operations/GetRelatedTransactionsTransactionsTransactionIdRelatedGetRequest.md)                       | :heavy_check_mark:                                                                                                                                                                               | The request object to use for the request.                                                                                                                                                       |
| `security`                                                                                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\GetRelatedTransactionsTransactionsTransactionIdRelatedGetSecurity](../../Models/tenanted/GetRelatedTransactionsTransactionsTransactionIdRelatedGetSecurity.md) | :heavy_check_mark:                                                                                                                                                                               | The security requirements to use for the request.                                                                                                                                                |

### Response

**[?Operations\GetRelatedTransactionsTransactionsTransactionIdRelatedGetResponse](../../Models/Operations/GetRelatedTransactionsTransactionsTransactionIdRelatedGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch

Reclassify a transaction as tax-only, or restore it. Set `taxOnly` to `true` to mark it: a `SALE` becomes `TAX_COLLECTION` and a credit note becomes `TAX_REFUND`. Set it to `false` to unmark: a `TAX_COLLECTION` restores to `SALE`, and a `TAX_REFUND` re-derives `FULL_CREDIT_NOTE` or `PARTIAL_CREDIT_NOTE` from the amounts. Only `type` changes; every amount is preserved. Marking a type that is already tax-only, or unmarking one that is not, is a no-op that returns the transaction unchanged. A type this cannot apply to, or a locked or already-filed transaction, answers `409`. Updating a transaction you do not own answers `404`, identical to one that does not exist.

### Example Usage

<!-- UsageSnippet language="php" operationID="set_transaction_tax_only_transactions__transaction_id__tax_only_patch" method="patch" path="/transactions/{transaction_id}/tax-only" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchRequest(
    transactionId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    transactionTaxOnlyUpdate: new \KintsugiTax\SDK\Models\Tenanted\TransactionTaxOnlyUpdate(
        taxOnly: true,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->transactions->setTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->transaction !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                                                          | Type                                                                                                                                                                                               | Required                                                                                                                                                                                           | Description                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                                                                         | [Operations\SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchRequest](../../Models/Operations/SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                                                                 | The request object to use for the request.                                                                                                                                                         |
| `security`                                                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchSecurity](../../Models/tenanted/SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchSecurity.md) | :heavy_check_mark:                                                                                                                                                                                 | The security requirements to use for the request.                                                                                                                                                  |

### Response

**[?Operations\SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchResponse](../../Models/Operations/SetTransactionTaxOnlyTransactionsTransactionIdTaxOnlyPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |