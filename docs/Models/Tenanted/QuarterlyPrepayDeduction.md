# QuarterlyPrepayDeduction

One monthly prepayment netted against a quarterly reconciliation filing.


## Fields

| Field                                                       | Type                                                        | Required                                                    | Description                                                 | Example                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------- |
| `label`                                                     | *string*                                                    | :heavy_check_mark:                                          | Human-readable label, e.g. 'April prepayment'.              | April prepayment                                            |
| `amount`                                                    | *string*                                                    | :heavy_check_mark:                                          | Prepayment tax liability subtracted from the quarter total. | 10.00                                                       |
| `filingId`                                                  | *string*                                                    | :heavy_check_mark:                                          | Identifier of the monthly prepayment filing.                |                                                             |