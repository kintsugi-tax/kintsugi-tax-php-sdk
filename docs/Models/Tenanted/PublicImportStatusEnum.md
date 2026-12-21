# PublicImportStatusEnum

Frozen projection of the import lifecycle status.

Mirrors ``ImportStatusEnum`` except ``ARCHIVED``: an archived import is hidden
from every read on this surface (byte-identical 404), so the value can never
reach a response.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `New`               | NEW                 |
| `Submitted`         | SUBMITTED           |
| `VirusScanFailed`   | VIRUS_SCAN_FAILED   |
| `ValidationSubmit`  | VALIDATION_SUBMIT   |
| `Validating`        | VALIDATING          |
| `ValidationSuccess` | VALIDATION_SUCCESS  |
| `ValidationFailure` | VALIDATION_FAILURE  |
| `ImportStarted`     | IMPORT_STARTED      |
| `Importing`         | IMPORTING           |
| `Failure`           | FAILURE             |
| `Success`           | SUCCESS             |
| `Cancelled`         | CANCELLED           |
| `ConfirmPending`    | CONFIRM_PENDING     |