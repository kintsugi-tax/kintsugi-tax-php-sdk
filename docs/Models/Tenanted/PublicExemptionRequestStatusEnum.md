# PublicExemptionRequestStatusEnum

Progress of a certificate-collection request sent to a customer.

Poll until ``COMPLETED`` or ``REJECTED``. ``PARTIALLY_COMPLETED`` means some
jurisdictions still need certificates.


## Values

| Name                 | Value                |
| -------------------- | -------------------- |
| `Sent`               | SENT                 |
| `InReview`           | IN_REVIEW            |
| `PartiallyCompleted` | PARTIALLY_COMPLETED  |
| `Completed`          | COMPLETED            |
| `Rejected`           | REJECTED             |
| `Cancelled`          | CANCELLED            |