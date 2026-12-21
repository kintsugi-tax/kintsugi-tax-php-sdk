# ExemptionCertificate

A certificate document attached to an exemption.


## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                | Example                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `id`                                                       | *string*                                                   | :heavy_check_mark:                                         | Kintsugi's unique identifier for the certificate document. |                                                            |
| `fileName`                                                 | *string*                                                   | :heavy_check_mark:                                         | Name the file was uploaded under.                          | resale-certificate.pdf                                     |
| `mimeType`                                                 | *string*                                                   | :heavy_check_mark:                                         | Media type of the file.                                    | application/pdf                                            |
| `fileSizeBytes`                                            | *int*                                                      | :heavy_check_mark:                                         | Size of the file in bytes.                                 | 20481                                                      |