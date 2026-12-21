# BackFilingRequestPeriod

One eligible back-filing period for a registration.


## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `startDate`                                                   | [\DateTime](https://www.php.net/manual/en/class.datetime.php) | :heavy_check_mark:                                            | First day of the period, as YYYY-MM-DD.                       |
| `endDate`                                                     | [\DateTime](https://www.php.net/manual/en/class.datetime.php) | :heavy_check_mark:                                            | Last day of the period, as YYYY-MM-DD.                        |
| `label`                                                       | *string*                                                      | :heavy_check_mark:                                            | Human-readable period label.                                  |