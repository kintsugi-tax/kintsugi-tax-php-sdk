# TransactionCustomerWrite

Buyer details to attach when creating or updating a transaction.


## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `externalId`                                                                                | *?string*                                                                                   | :heavy_minus_sign:                                                                          | Your stable identifier for the customer. Omit or send `null` when the transaction has none. |
| `name`                                                                                      | *?string*                                                                                   | :heavy_minus_sign:                                                                          | Customer name.                                                                              |
| `email`                                                                                     | *?string*                                                                                   | :heavy_minus_sign:                                                                          | Customer email.                                                                             |
| `companyName`                                                                               | *?string*                                                                                   | :heavy_minus_sign:                                                                          | Customer company name.                                                                      |