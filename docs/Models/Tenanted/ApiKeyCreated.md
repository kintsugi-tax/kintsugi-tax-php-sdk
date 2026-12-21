# ApiKeyCreated

A newly created API key, including its one-time secret token.


## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                      | *string*                                                                                                  | :heavy_check_mark:                                                                                        | Opaque unique identifier of the created key. Treat as opaque.                                             |
| `token`                                                                                                   | *string*                                                                                                  | :heavy_check_mark:                                                                                        | The secret API-key token. Shown ONCE, here, at creation; it cannot be retrieved later. Store it securely. |