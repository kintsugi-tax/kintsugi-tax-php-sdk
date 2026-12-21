# ProductCategory

A top-level tax category and the subcategories valid under it.


## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `publicProductCategoryEnum`                                                                                      | [\KintsugiTax\SDK\Models\Tenanted\PublicProductCategoryEnum](../../Models/tenanted/PublicProductCategoryEnum.md) | :heavy_check_mark:                                                                                               | Top-level tax category for a product.                                                                            |
| `subcategories`                                                                                                  | array<[\KintsugiTax\SDK\Models\Tenanted\ProductSubcategory](../../Models/tenanted/ProductSubcategory.md)>        | :heavy_check_mark:                                                                                               | Subcategories valid under this category. Never empty.                                                            |