# Products

## Overview

### Available Operations

* [getProductsV1ProductsGet](#getproductsv1productsget) - Get products
* [createProductV1ProductsPost](#createproductv1productspost) - Create product
* [getProductCategoriesV1ProductsCategoriesGet](#getproductcategoriesv1productscategoriesget) - Get product categories
* [get](#get) - Get product by id
* [update](#update) - Update product

## getProductsV1ProductsGet

Retrieve a paginated list of products based on filters and search query.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_products_v1_products_get" method="get" path="/v1/products" -->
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

$request = new Operations\GetProductsV1ProductsGetRequest(
    xOrganizationId: 'org_12345',
);

$response = $sdk->products->getProductsV1ProductsGet(
    request: $request
);

if ($response->pageProductRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                | Type                                                                                                     | Required                                                                                                 | Description                                                                                              |
| -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `$request`                                                                                               | [Operations\GetProductsV1ProductsGetRequest](../../Models/Operations/GetProductsV1ProductsGetRequest.md) | :heavy_check_mark:                                                                                       | The request object to use for the request.                                                               |

### Response

**[?Operations\GetProductsV1ProductsGetResponse](../../Models/Operations/GetProductsV1ProductsGetResponse.md)**

### Errors

| Error Type                                                                           | Status Code                                                                          | Content Type                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 401, 404                                                                             | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\BackendSrcProductsSchemasResponsesValidationErrorResponse | 422                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 500                                                                                  | application/json                                                                     |
| Errors\APIException                                                                  | 4XX, 5XX                                                                             | \*/\*                                                                                |

## createProductV1ProductsPost

The Create Product API allows users to manually create a new product
    in the system. This includes specifying product details such as category,
    subcategory, and tax exemption status, etc. You can
    retrieve supported categories and subcategories from the
    [GET /products/categories endpoint](/reference/api/products/get-product-categories),
    or browse the full catalog with descriptions and examples in the
    [Product Categories guide](/docs/guides/product-categories).

    Idempotent on ``(organization_id, external_id, source)`` for connectionless
    creates (CP-4726): a re-POST of an existing identity returns ``200``. A live
    match is unchanged; a previously deleted match is revived (status returns to
    ``PENDING``). Use PUT to update fields.

### Example Usage

<!-- UsageSnippet language="php" operationID="create_product_v1_products_post" method="post" path="/v1/products" -->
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

$productCreateManual = new \KintsugiTax\SDK\Models\V1\ProductCreateManual(
    externalId: 'prod_001',
    name: 'T-shirts',
    description: 'Common items of everyday wearing apparel designed for human use, covering a wide variety of non-specialized garments.',
    productStatusEnum: \KintsugiTax\SDK\Models\V1\ProductStatusEnum::Approved,
    publicProductCategoryEnum: \KintsugiTax\SDK\Models\V1\PublicProductCategoryEnum::Physical,
    productSubcategory: 'General Clothing',
    taxExempt: false,
    sourceEnum: \KintsugiTax\SDK\Models\V1\SourceEnum::Bigcommerce,
);

$response = $sdk->products->createProductV1ProductsPost(
    productCreateManual: $productCreateManual,
    xOrganizationId: 'org_12345'

);

if ($response->productRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                | Type                                                                                     | Required                                                                                 | Description                                                                              | Example                                                                                  |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `productCreateManual`                                                                    | [\KintsugiTax\SDK\Models\V1\ProductCreateManual](../../Models/v1/ProductCreateManual.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |                                                                                          |
| `xOrganizationId`                                                                        | *string*                                                                                 | :heavy_check_mark:                                                                       | The unique identifier for the organization making the request                            | org_12345                                                                                |

### Response

**[?Operations\CreateProductV1ProductsPostResponse](../../Models/Operations/CreateProductV1ProductsPostResponse.md)**

### Errors

| Error Type                                                                           | Status Code                                                                          | Content Type                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 401                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\BackendSrcProductsSchemasResponsesValidationErrorResponse | 422                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 500                                                                                  | application/json                                                                     |
| Errors\APIException                                                                  | 4XX, 5XX                                                                             | \*/\*                                                                                |

## getProductCategoriesV1ProductsCategoriesGet

The Get Product Categories API retrieves all
    product categories.  This endpoint helps users understand and select the
    appropriate categories for their products.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_product_categories_v1_products_categories_get" method="get" path="/v1/products/categories" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->products->getProductCategoriesV1ProductsCategoriesGet(
    xOrganizationId: 'org_12345'
);

if ($response->responseGetProductCategoriesV1ProductsCategoriesGet !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetProductCategoriesV1ProductsCategoriesGetResponse](../../Models/Operations/GetProductCategoriesV1ProductsCategoriesGetResponse.md)**

### Errors

| Error Type                                                                           | Status Code                                                                          | Content Type                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 401                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\BackendSrcProductsSchemasResponsesValidationErrorResponse | 422                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 500                                                                                  | application/json                                                                     |
| Errors\APIException                                                                  | 4XX, 5XX                                                                             | \*/\*                                                                                |

## get

The Get Product By ID API retrieves detailed information about
    a single product by its unique ID. This API helps in viewing the specific details
    of a product, including its attributes, status, and categorization.

### Example Usage

<!-- UsageSnippet language="php" operationID="get_product_by_id_v1_products__product_id__get" method="get" path="/v1/products/{product_id}" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;

$sdk = SDK\SDK::builder()
    ->setSecurity(
        '<YOUR_API_KEY_HERE>'
    )
    ->build();



$response = $sdk->products->get(
    productId: '<id>',
    xOrganizationId: 'org_12345'

);

if ($response->productRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                     | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `productId`                                                   | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the product you want to retrieve.   |                                                               |
| `xOrganizationId`                                             | *string*                                                      | :heavy_check_mark:                                            | The unique identifier for the organization making the request | org_12345                                                     |

### Response

**[?Operations\GetProductByIdV1ProductsProductIdGetResponse](../../Models/Operations/GetProductByIdV1ProductsProductIdGetResponse.md)**

### Errors

| Error Type                                                                           | Status Code                                                                          | Content Type                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 401                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\BackendSrcProductsSchemasResponsesValidationErrorResponse | 422                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 500                                                                                  | application/json                                                                     |
| Errors\APIException                                                                  | 4XX, 5XX                                                                             | \*/\*                                                                                |

## update

The Update Product API allows users to modify the details of
    an existing product identified by its unique product_id. You can
    retrieve supported categories and subcategories from the
    [GET /products/categories endpoint](/reference/api/products/get-product-categories),
    or browse the full catalog with descriptions and examples in the
    [Product Categories guide](/docs/guides/product-categories)

### Example Usage

<!-- UsageSnippet language="php" operationID="update_product_v1_products__product_id__put" method="put" path="/v1/products/{product_id}" -->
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



$response = $sdk->products->update(
    productId: '<id>',
    requestBody: new \KintsugiTax\SDK\Models\V1\ProductUpdateV2(
        name: 'Updated T-Shirt',
        productStatusEnum: \KintsugiTax\SDK\Models\V1\ProductStatusEnum::Approved,
        productCategory: 'Physical',
        productSubcategory: 'General Clothing',
        taxExempt: false,
        externalId: 'prod_001',
        description: 'An updated description for the product',
        classificationFailed: false,
    ),
    xOrganizationId: 'org_12345'

);

if ($response->productRead !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                                                 | Type                                                                                                                      | Required                                                                                                                  | Description                                                                                                               | Example                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `productId`                                                                                                               | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | Unique identifier of the product to be updated.                                                                           |                                                                                                                           |
| `requestBody`                                                                                                             | [\KintsugiTax\SDK\Models\V1\ProductUpdate\|\KintsugiTax\SDK\Models\V1\ProductUpdateV2](../../Models/Operations/Product.md) | :heavy_check_mark:                                                                                                        | N/A                                                                                                                       |                                                                                                                           |
| `xOrganizationId`                                                                                                         | *string*                                                                                                                  | :heavy_check_mark:                                                                                                        | The unique identifier for the organization making the request                                                             | org_12345                                                                                                                 |

### Response

**[?Operations\UpdateProductV1ProductsProductIdPutResponse](../../Models/Operations/UpdateProductV1ProductsProductIdPutResponse.md)**

### Errors

| Error Type                                                                           | Status Code                                                                          | Content Type                                                                         |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 401                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\BackendSrcProductsSchemasResponsesValidationErrorResponse | 422                                                                                  | application/json                                                                     |
| \KintsugiTax\SDK\Models\V1\ErrorResponse                                             | 500                                                                                  | application/json                                                                     |
| Errors\APIException                                                                  | 4XX, 5XX                                                                             | \*/\*                                                                                |