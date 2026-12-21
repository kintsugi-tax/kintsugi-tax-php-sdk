# ImportFailureReasonEnum

Why an import failed, as published on the tenanted ``Import``.

There is no internal counterpart: the stored failure payload takes many
shapes, and ``domains.import_failure`` collapses them onto this vocabulary.
The values are the wire contract, so they never change once released.


## Values

| Name                  | Value                 |
| --------------------- | --------------------- |
| `DuplicateContent`    | duplicate_content     |
| `VirusScanFailed`     | virus_scan_failed     |
| `UploadUnavailable`   | upload_unavailable    |
| `UploadSizeMismatch`  | upload_size_mismatch  |
| `UnsupportedFileType` | unsupported_file_type |
| `InvalidWorkbook`     | invalid_workbook      |
| `ValidationFailed`    | validation_failed     |
| `ImportFailed`        | import_failed         |