# ImportIngestRequest

Body to start importing the validated rows.


## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `submitMode`                                                                                                  | [Tenanted\Submitmode](../../Models/tenanted/Submitmode.md)                                                    | :heavy_check_mark:                                                                                            | ALL requires every row to have passed validation. VALID_ONLY imports the rows that passed and skips the rest. |
| `idempotencyKey`                                                                                              | *string*                                                                                                      | :heavy_check_mark:                                                                                            | Caller-supplied key so a retried import request does not queue twice.                                         |