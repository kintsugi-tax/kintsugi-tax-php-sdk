# BackFilingRequestResult

The filings created by a back-filing request (unapproved BACK_FILING rows).


## Fields

| Field                                                                             | Type                                                                              | Required                                                                          | Description                                                                       | Example                                                                           |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `created`                                                                         | array<[\KintsugiTax\SDK\Models\Tenanted\Filing](../../Models/tenanted/Filing.md)> | :heavy_check_mark:                                                                | The BACK_FILING filings created by this request, unapproved.                      |                                                                                   |
| `totalCreated`                                                                    | *int*                                                                             | :heavy_check_mark:                                                                | How many filings were created.                                                    | 2                                                                                 |