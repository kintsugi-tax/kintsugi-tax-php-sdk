# PublicTransactionTypeEnum

Document shape of the transaction.

Credit-note and tax-refund types reverse or adjust prior sales; use this to
separate forward sales from reversals when aggregating revenue or tax.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `Sale`              | SALE                |
| `FullCreditNote`    | FULL_CREDIT_NOTE    |
| `PartialCreditNote` | PARTIAL_CREDIT_NOTE |
| `TaxRefund`         | TAX_REFUND          |
| `TaxCollection`     | TAX_COLLECTION      |