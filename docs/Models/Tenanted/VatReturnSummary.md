# VatReturnSummary

Totals across the whole VAT return.


## Fields

| Field                                                 | Type                                                  | Required                                              | Description                                           | Example                                               |
| ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| `totalOutputVat`                                      | *string*                                              | :heavy_check_mark:                                    | VAT charged on sales.                                 | 10.00                                                 |
| `totalInputVat`                                       | *string*                                              | :heavy_check_mark:                                    | VAT recoverable on purchases.                         | 10.00                                                 |
| `netVatPayable`                                       | *string*                                              | :heavy_check_mark:                                    | Output VAT minus input VAT. Negative is a refund due. | 10.00                                                 |
| `totalSalesExVat`                                     | *string*                                              | :heavy_check_mark:                                    | Sales excluding VAT.                                  | 10.00                                                 |
| `totalPurchasesExVat`                                 | *string*                                              | :heavy_check_mark:                                    | Purchases excluding VAT.                              | 10.00                                                 |