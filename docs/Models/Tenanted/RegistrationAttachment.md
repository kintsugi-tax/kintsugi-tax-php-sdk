# RegistrationAttachment

Metadata for a file stored against a registration.


## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   | Example                                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `id`                                                          | *string*                                                      | :heavy_check_mark:                                            | Kintsugi's unique identifier for the stored attachment.       |                                                               |
| `fileName`                                                    | *string*                                                      | :heavy_check_mark:                                            | The uploaded file's name.                                     | state-portal-confirmation.pdf                                 |
| `mimeType`                                                    | *string*                                                      | :heavy_check_mark:                                            | The uploaded file's MIME type, as sent by the client.         | application/pdf                                               |
| `fileSizeBytes`                                               | *int*                                                         | :heavy_check_mark:                                            | The uploaded file's size in bytes.                            | 20480                                                         |
| `createdAt`                                                   | [\DateTime](https://www.php.net/manual/en/class.datetime.php) | :heavy_check_mark:                                            | When the attachment was stored, as an RFC-3339 UTC timestamp. | 2026-07-28T12:00:00Z                                          |