# Tenanted.Products

## Overview

### Available Operations

* [createProductProductsPost](#createproductproductspost) - Create a product
* [listProductsProductsGet](#listproductsproductsget) - List products
* [bulkApproveProductsProductsBulkApprovePost](#bulkapproveproductsproductsbulkapprovepost) - Approve partially-approved products in bulk
* [listProductCategoriesProductsCategoriesGet](#listproductcategoriesproductscategoriesget) - List the product category catalog
* [getProductProductsProductIdGet](#getproductproductsproductidget) - Get a product by id
* [updateProductProductsProductIdPatch](#updateproductproductsproductidpatch) - Update a product
* [archiveProductProductsProductIdDelete](#archiveproductproductsproductiddelete) - Archive a product

## createProductProductsPost

Create a product in the resolved organization. Idempotent on `externalId` and `source`: sending the same values again returns the existing product unchanged and responds `200` instead of creating a duplicate. If the match is a product you previously deleted, it is restored (not duplicated) so its tax history stays attached to it; a restored product re-enters classification and its `status` returns to `PENDING`, so it is not used in tax calculation until it is approved again. The product is not otherwise updated by this call; use `PATCH /products/{productId}` to update. `source` accepts only the curated public values. `status` does not accept ARCHIVED; archive an existing product with `DELETE /products/{productId}`.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_product_products_post" method="post" path="/products" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\CreateProductProductsPostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    productCreate: new \KintsugiTax\SDK\Models\Tenanted\ProductCreate(
        externalId: 'sku-1001',
        name: 'Blue T-Shirt',
        publicProductCategoryEnum: \KintsugiTax\SDK\Models\Tenanted\PublicProductCategoryEnum::Digital,
        productSubcategory: 'General Clothing',
        taxExempt: false,
        source: Tenanted\ProductCreateSource::Api,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\CreateProductProductsPostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->createProductProductsPost(
    request: $request,
    security: $requestSecurity
);

if ($response->product !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                        | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                       | [Operations\CreateProductProductsPostRequest](../../Models/Operations/CreateProductProductsPostRequest.md)                       | :heavy_check_mark:                                                                                                               | The request object to use for the request.                                                                                       |
| `security`                                                                                                                       | [\KintsugiTax\SDK\Models\Tenanted\CreateProductProductsPostSecurity](../../Models/tenanted/CreateProductProductsPostSecurity.md) | :heavy_check_mark:                                                                                                               | The security requirements to use for the request.                                                                                |

### Response

**[?Operations\CreateProductProductsPostResponse](../../Models/Operations/CreateProductProductsPostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listProductsProductsGet

List products, keyset-paginated. Covers every organization your credential owns; send an `Organization-Id`, `Connection-Id` or `Entity-Id` selector to narrow to one. Filter with `status`, `source` (comma-separated), `search`, `productCategory` and `productSubcategory`, and sort with `orderBy`/`order`; omit `orderBy` to page in the default id order. Pass `limit` and the opaque `cursor` from a prior response to page. A cursor is only valid for the sort, filters AND organization scope it was issued under, including any selector header: change any of them and start again from the first page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_products_products_get" method="get" path="/products" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListProductsProductsGetRequest(
    status: 'APPROVED,PENDING',
    source: 'SHOPIFY,API',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListProductsProductsGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->listProductsProductsGet(
    request: $request,
    security: $requestSecurity
);

if ($response->cursorPageProduct !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                    | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                   | [Operations\ListProductsProductsGetRequest](../../Models/Operations/ListProductsProductsGetRequest.md)                       | :heavy_check_mark:                                                                                                           | The request object to use for the request.                                                                                   |
| `security`                                                                                                                   | [\KintsugiTax\SDK\Models\Tenanted\ListProductsProductsGetSecurity](../../Models/tenanted/ListProductsProductsGetSecurity.md) | :heavy_check_mark:                                                                                                           | The security requirements to use for the request.                                                                            |

### Response

**[?Operations\ListProductsProductsGetResponse](../../Models/Operations/ListProductsProductsGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## bulkApproveProductsProductsBulkApprovePost

Approve partially-approved products in one organization, either by naming `productIds` (at most 100) or by `filters`. Provide exactly one of the two: sending both, or neither, returns 400. The approval is atomic: either every matched product is approved or none is. `approvedCount` and `skippedCount` report what actually changed, not how many you asked for. An id that is not partially-approved, does not exist, or belongs to an organization your credential cannot access is counted in `skippedCount`, never approved. Each approved product is marked as manually edited, so a later connector sync skips it. Send the target organization as `Organization-Id` when your credential owns more than one.

### Example Usage

<!-- UsageSnippet language="php" operationID="bulk_approve_products_products_bulk_approve_post" method="post" path="/products/bulk-approve" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\BulkApproveProductsProductsBulkApprovePostRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    bulkApproveRequest: new \KintsugiTax\SDK\Models\Tenanted\BulkApproveRequest(
        productIds: [
            'prod_1',
            'prod_2',
        ],
        filters: new \KintsugiTax\SDK\Models\Tenanted\BulkApproveFilters(
            productSubcategory: 'General Clothing',
            source: Tenanted\BulkApproveFiltersSource::Shopify,
        ),
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\BulkApproveProductsProductsBulkApprovePostSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->bulkApproveProductsProductsBulkApprovePost(
    request: $request,
    security: $requestSecurity
);

if ($response->bulkApproveResult !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                          | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                                         | [Operations\BulkApproveProductsProductsBulkApprovePostRequest](../../Models/Operations/BulkApproveProductsProductsBulkApprovePostRequest.md)                       | :heavy_check_mark:                                                                                                                                                 | The request object to use for the request.                                                                                                                         |
| `security`                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\BulkApproveProductsProductsBulkApprovePostSecurity](../../Models/tenanted/BulkApproveProductsProductsBulkApprovePostSecurity.md) | :heavy_check_mark:                                                                                                                                                 | The security requirements to use for the request.                                                                                                                  |

### Response

**[?Operations\BulkApproveProductsProductsBulkApprovePostResponse](../../Models/Operations/BulkApproveProductsProductsBulkApprovePostResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## listProductCategoriesProductsCategoriesGet

List every tax category and the subcategory labels valid under it. Use it to build category/subcategory pickers: the `category` and each `label` are the exact values `productCategory` and `productSubcategory` accept on create, update and recategorize. The catalog is the same for every caller.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_product_categories_products_categories_get" method="get" path="/products/categories" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use Brick\DateTime\LocalDate;
use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();


$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ListProductCategoriesProductsCategoriesGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->listProductCategoriesProductsCategoriesGet(
    security: $requestSecurity,
    apiVersion: LocalDate::parse('2026-12-12')

);

if ($response->responseListProductCategoriesProductsCategoriesGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                          | Type                                                                                                                                                               | Required                                                                                                                                                           | Description                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `security`                                                                                                                                                         | [\KintsugiTax\SDK\Models\Tenanted\ListProductCategoriesProductsCategoriesGetSecurity](../../Models/tenanted/ListProductCategoriesProductsCategoriesGetSecurity.md) | :heavy_check_mark:                                                                                                                                                 | The security requirements to use for the request.                                                                                                                  |
| `apiVersion`                                                                                                                                                       | [\DateTime](https://www.php.net/manual/en/class.datetime.php)                                                                                                      | :heavy_minus_sign:                                                                                                                                                 | N/A                                                                                                                                                                |

### Response

**[?Operations\ListProductCategoriesProductsCategoriesGetResponse](../../Models/Operations/ListProductCategoriesProductsCategoriesGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## getProductProductsProductIdGet

Fetch a single product by id. Searched across every organization your credential owns, so no selector is needed for a known id.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_product_products__product_id__get" method="get" path="/products/{product_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\GetProductProductsProductIdGetRequest(
    productId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\GetProductProductsProductIdGetSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->getProductProductsProductIdGet(
    request: $request,
    security: $requestSecurity
);

if ($response->product !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                  | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `$request`                                                                                                                                 | [Operations\GetProductProductsProductIdGetRequest](../../Models/Operations/GetProductProductsProductIdGetRequest.md)                       | :heavy_check_mark:                                                                                                                         | The request object to use for the request.                                                                                                 |
| `security`                                                                                                                                 | [\KintsugiTax\SDK\Models\Tenanted\GetProductProductsProductIdGetSecurity](../../Models/tenanted/GetProductProductsProductIdGetSecurity.md) | :heavy_check_mark:                                                                                                                         | The security requirements to use for the request.                                                                                          |

### Response

**[?Operations\GetProductProductsProductIdGetResponse](../../Models/Operations/GetProductProductsProductIdGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## updateProductProductsProductIdPatch

Update a product's editable fields. This is a partial update: only the fields you send change, and any field you omit is left as-is. No field accepts null; null returns 422. `externalId` must stay unique per organization; reusing another product's value returns 409. `productCategory` and `productSubcategory` must resolve to a supported tax code or the request returns 400. `taxExempt` is honored when the category is unchanged; on a recategorize the exemption is derived from the new category and the sent value is ignored. A product on an exempt category stays exempt when the PATCH sends `taxExempt`. A PATCH that changes a field marks the product as manually edited, so a later connector sync skips it. A PATCH that changes nothing does not. `source` is not editable. Returns 404 if the product does not exist, is archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="update_product_products__product_id__patch" method="patch" path="/products/{product_id}" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\UpdateProductProductsProductIdPatchRequest(
    productId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
    productUpdate: new \KintsugiTax\SDK\Models\Tenanted\ProductUpdate(
        externalId: 'sku-1001',
        name: 'Blue T-Shirt',
        productSubcategory: 'General Clothing',
        taxExempt: false,
    ),
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\UpdateProductProductsProductIdPatchSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->updateProductProductsProductIdPatch(
    request: $request,
    security: $requestSecurity
);

if ($response->product !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                            | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                           | [Operations\UpdateProductProductsProductIdPatchRequest](../../Models/Operations/UpdateProductProductsProductIdPatchRequest.md)                       | :heavy_check_mark:                                                                                                                                   | The request object to use for the request.                                                                                                           |
| `security`                                                                                                                                           | [\KintsugiTax\SDK\Models\Tenanted\UpdateProductProductsProductIdPatchSecurity](../../Models/tenanted/UpdateProductProductsProductIdPatchSecurity.md) | :heavy_check_mark:                                                                                                                                   | The security requirements to use for the request.                                                                                                    |

### Response

**[?Operations\UpdateProductProductsProductIdPatchResponse](../../Models/Operations/UpdateProductProductsProductIdPatchResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |

## archiveProductProductsProductIdDelete

Archive a product. It is removed from this API: afterwards it is absent from `GET /products` and returns 404 from every read, exactly as a product that never existed does. The identity stays taken: creating a product again with the same `externalId` and `source` restores this product and returns it with `200`, and a transaction or sync that references the same `externalId` restores it too. Returns 404 if the product does not exist, is already archived, or belongs to an organization your credential cannot access.

### Example Usage

<!-- UsageSnippet language="php" operationID="archive_product_products__product_id__delete" method="delete" path="/products/{product_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;
use KintsugiTax\SDK\Models\Tenanted;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ArchiveProductProductsProductIdDeleteRequest(
    productId: '<id>',
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new \KintsugiTax\SDK\Models\Tenanted\ArchiveProductProductsProductIdDeleteSecurity(
    tenantedAPIKeyHeader: '<YOUR_API_KEY_HERE>',
);

$response = $sdk->tenanted->products->archiveProductProductsProductIdDelete(
    request: $request,
    security: $requestSecurity
);

if ($response->statusCode === 200) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                                                | Type                                                                                                                                                     | Required                                                                                                                                                 | Description                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                                                                               | [Operations\ArchiveProductProductsProductIdDeleteRequest](../../Models/Operations/ArchiveProductProductsProductIdDeleteRequest.md)                       | :heavy_check_mark:                                                                                                                                       | The request object to use for the request.                                                                                                               |
| `security`                                                                                                                                               | [\KintsugiTax\SDK\Models\Tenanted\ArchiveProductProductsProductIdDeleteSecurity](../../Models/tenanted/ArchiveProductProductsProductIdDeleteSecurity.md) | :heavy_check_mark:                                                                                                                                       | The security requirements to use for the request.                                                                                                        |

### Response

**[?Operations\ArchiveProductProductsProductIdDeleteResponse](../../Models/Operations/ArchiveProductProductsProductIdDeleteResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 409, 422                   | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |