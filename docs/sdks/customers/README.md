# Customers

## Overview

### Available Operations

* [list](#list) - Get customers
* [create](#create) - Create customer
* [getByExternalId](#getbyexternalid) - Get customer by external id
* [getById](#getbyid) - Get customer by id
* [update](#update) - Update customer
* [getTransactions](#gettransactions) - Get transactions by customer id
* [createTransaction](#createtransaction) - Create transaction by customer id

## list

The Get Customers API retrieves
    a paginated list of customers based on specified filters.
    This API allows searching, filtering by country and state, and sorting the results.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_customers_v1" method="get" path="/v1/customers" -->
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

$request = new Operations\GetCustomersV1Request(
    searchQuery: 'John',
    country: [
        'U',
        'S',
    ],
    state: 'CA',
    sourceIn: 'SHOPIFY,API',
    connectionIdIn: 'conn_abc123,conn_def456',
    orderBy: 'created_at,street_1,street_2,city,state,postal_code,country,status',
    xOrganizationId: 'org_12345',
);

$response = $sdk->customers->list(
    request: $request
);

if ($response->pageCustomerRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                            | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `$request`                                                                           | [Operations\GetCustomersV1Request](../../Models/Operations/GetCustomersV1Request.md) | :heavy_check_mark:                                                                   | The request object to use for the request.                                           |

### Response

**[?Operations\GetCustomersV1Response](../../Models/Operations/GetCustomersV1Response.md)**

### Errors

| Error Type                                                                     | Status Code                                                                    | Content Type                                                                   |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 401, 404                                                                       | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\BackendSrcCustomersResponsesValidationErrorResponse | 422                                                                            | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 500                                                                            | application/json                                                               |
| Errors\APIException                                                            | 4XX, 5XX                                                                       | \*/\*                                                                          |

## create

The Create Customer API enables the creation of a new customer record with essential
details like name, contact information, and address, along with optional metadata.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_customer_v1_customers_post" method="post" path="/v1/customers" -->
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

$customerCreate = new \KintsugiTax\SDK\Models\V1\CustomerCreate(
    phone: '987-654-3210',
    street1: '456 Elm St',
    street2: 'Suite 202',
    city: 'Metropolis',
    county: 'Wayne',
    state: 'NY',
    postalCode: '10001',
    country: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
    name: 'Jane Smith',
    externalId: 'cust_002',
    statusEnum: \KintsugiTax\SDK\Models\V1\StatusEnum::Archived,
    email: 'jane.smith@example.com',
    source: \KintsugiTax\SDK\Models\V1\SourceEnum::Shopify,
    addressStatus: \KintsugiTax\SDK\Models\V1\AddressStatus::PartiallyVerified,
);

$response = $sdk->customers->create(
    customerCreate: $customerCreate,
    xOrganizationId: 'org_12345'

);

if ($response->customerRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                      | Type                                                                           | Required                                                                       | Description                                                                    | Example                                                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `customerCreate`                                                               | [\KintsugiTax\SDK\Models\V1\CustomerCreate](../../Models/v1/CustomerCreate.md) | :heavy_check_mark:                                                             | N/A                                                                            |                                                                                |
| `xOrganizationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | The unique identifier for the organization making the request                  | org_12345                                                                      |

### Response

**[?Operations\CreateCustomerV1CustomersPostResponse](../../Models/Operations/CreateCustomerV1CustomersPostResponse.md)**

### Errors

| Error Type                                                                     | Status Code                                                                    | Content Type                                                                   |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 401, 404                                                                       | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\BackendSrcCustomersResponsesValidationErrorResponse | 422                                                                            | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 500                                                                            | application/json                                                               |
| Errors\APIException                                                            | 4XX, 5XX                                                                       | \*/\*                                                                          |

## getByExternalId

The Get Customer By External ID API retrieves the details of a single customer using
their external identifier. This endpoint is useful for accessing customer data when only
an external ID is available.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_customer_by_external_id_v1_customers_external__external_id__get" method="get" path="/v1/customers/external/{external_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->customers->getByExternalId(
    externalId: 'external_12345',
    xOrganizationId: 'org_12345'

);

if ($response->customerRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `externalId`                                                  | *string*                                                      | :heavy_check_mark:                                            | The external identifier of the customer to retrieve.          | external_12345                                                |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetCustomerByExternalIdV1CustomersExternalExternalIdGetResponse](../../Models/Operations/GetCustomerByExternalIdV1CustomersExternalExternalIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getById

The Get Customer By ID API retrieves the details of a single customer
    using their unique identifier. It returns customer-specific data,
    including contact information, address, name and metadata, etc.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_customer_by_id_v1_customers__customer_id__get" method="get" path="/v1/customers/{customer_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->customers->getById(
    customerId: 'cust_abc123',
    xOrganizationId: 'org_12345'

);

if ($response->customerRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `customerId`                                                  | *string*                                                      | :heavy_check_mark:                                            | Unique identifier of the customer                             | cust_abc123                                                   |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetCustomerByIdV1CustomersCustomerIdGetResponse](../../Models/Operations/GetCustomerByIdV1CustomersCustomerIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## update

The Update Customer API allows you to modify an existing customer's
    information using their unique identifier,
    enabling updates to their details as needed.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_customer_v1_customers__customer_id__put" method="put" path="/v1/customers/{customer_id}" -->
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

$customerUpdate = new \KintsugiTax\SDK\Models\V1\CustomerUpdate(
    phone: '987-654-3210',
    street1: '456 Elm St',
    street2: 'Suite 202',
    city: 'Metropolis',
    county: 'Wayne',
    state: 'NY',
    postalCode: '10001',
    country: \KintsugiTax\SDK\Models\V1\CountryCodeEnum::Us,
    fullAddress: '456 Elm St, Suite 202, Metropolis, NY 10001, US',
    name: 'Jane Smith',
    status: \KintsugiTax\SDK\Models\V1\StatusEnum::Active,
    email: 'john.doe@example.com',
    source: \KintsugiTax\SDK\Models\V1\SourceEnum::Shopify,
    addressStatus: \KintsugiTax\SDK\Models\V1\AddressStatus::Verified,
    externalId: 'cust_002',
);

$response = $sdk->customers->update(
    customerId: '<id>',
    customerUpdate: $customerUpdate,
    xOrganizationId: 'org_12345'

);

if ($response->customerRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                      | Type                                                                           | Required                                                                       | Description                                                                    | Example                                                                        |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `customerId`                                                                   | *string*                                                                       | :heavy_check_mark:                                                             | Unique identifier of the customer to be retrieved.                             |                                                                                |
| `customerUpdate`                                                               | [\KintsugiTax\SDK\Models\V1\CustomerUpdate](../../Models/v1/CustomerUpdate.md) | :heavy_check_mark:                                                             | N/A                                                                            |                                                                                |
| `xOrganizationId`                                                              | *string*                                                                       | :heavy_check_mark:                                                             | The unique identifier for the organization making the request                  | org_12345                                                                      |

### Response

**[?Operations\UpdateCustomerV1CustomersCustomerIdPutResponse](../../Models/Operations/UpdateCustomerV1CustomersCustomerIdPutResponse.md)**

### Errors

| Error Type                                                                     | Status Code                                                                    | Content Type                                                                   |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 401, 404                                                                       | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\BackendSrcCustomersResponsesValidationErrorResponse | 422                                                                            | application/json                                                               |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                       | 500                                                                            | application/json                                                               |
| Errors\APIException                                                            | 4XX, 5XX                                                                       | \*/\*                                                                          |

## getTransactions

Get a list of transactions for a customer by their unique ID. When pagination params are provided, this endpoint returns a paginated response. When omitted, it returns the legacy list response format (deprecated).

### Example Usage

<!-- UsageSnippet language="php" operationID="get_transactions_by_customer_id_v1_customers__customer_id__transactions_get" method="get" path="/v1/customers/{customer_id}/transactions" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->customers->getTransactions(
    customerId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->responseGetTransactionsByCustomerIdV1CustomersCustomerIdTransactionsGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `customerId`                                                  | *string*                                                      | :heavy_check_mark:                                            | N/A                                                           |                                                               |
| `page`                                                        | *?int*                                                        | :heavy_minus_sign:                                            | N/A                                                           |                                                               |
| `size`                                                        | *?int*                                                        | :heavy_minus_sign:                                            | N/A                                                           |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetTransactionsByCustomerIdV1CustomersCustomerIdTransactionsGetResponse](../../Models/Operations/GetTransactionsByCustomerIdV1CustomersCustomerIdTransactionsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## createTransaction

Create a new transaction for a specific customer.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_transaction_by_customer_id_v1_customers__customer_id__transactions_post" method="post" path="/v1/customers/{customer_id}/transactions" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\V1;
use KintsugiTax\SDK\Utils;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();

$transactionCreate = new \KintsugiTax\SDK\Models\V1\TransactionCreate(
    organizationId: '<id>',
    externalId: '<id>',
    date: Utils\Utils::parseDateTime('2023-02-16T04:36:50.697Z'),
    addresses: [],
    transactionItems: [
        new \KintsugiTax\SDK\Models\V1\TransactionItemCreateUpdate(
            organizationId: '<id>',
            date: Utils\Utils::parseDateTime('2024-05-13T04:49:24.946Z'),
            externalProductId: '<id>',
            quantity: 1,
            amount: 0,
            taxAmountImported: 0,
            taxRateImported: 0,
            taxAmountCalculated: 0,
            taxRateCalculated: 0,
            taxableAmount: 0,
        ),
    ],
);

$response = $sdk->customers->createTransaction(
    customerId: '<id>',
    transactionCreate: $transactionCreate,
    xOrganizationId: 'org_12345'

);

if ($response->transactionRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                            | Type                                                                                 | Required                                                                             | Description                                                                          | Example                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `customerId`                                                                         | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |                                                                                      |
| `transactionCreate`                                                                  | [\KintsugiTax\SDK\Models\V1\TransactionCreate](../../Models/v1/TransactionCreate.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |                                                                                      |
| `xOrganizationId`                                                                    | *string*                                                                             | :heavy_check_mark:                                                                   | The unique identifier for the organization making the request                        | org_12345                                                                            |

### Response

**[?Operations\CreateTransactionByCustomerIdV1CustomersCustomerIdTransactionsPostResponse](../../Models/Operations/CreateTransactionByCustomerIdV1CustomersCustomerIdTransactionsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\V1\HTTPValidationError | 422                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |