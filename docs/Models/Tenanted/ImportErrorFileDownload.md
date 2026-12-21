# ImportErrorFileDownload

Download instructions for an import's validation or row-processing error artifact.


## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `downloadUrl`                                                                                   | *string*                                                                                        | :heavy_check_mark:                                                                              | Presigned URL to download the error artifact. Empty when the bytes are returned inline instead. |
| `expiresInSeconds`                                                                              | *int*                                                                                           | :heavy_check_mark:                                                                              | How long downloadUrl stays valid, in seconds. 0 when downloadUrl is empty.                      |
| `inlineContentBase64`                                                                           | *?string*                                                                                       | :heavy_minus_sign:                                                                              | Base64-encoded error artifact bytes, present only when downloadUrl is empty.                    |