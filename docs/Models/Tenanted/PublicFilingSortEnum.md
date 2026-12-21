# PublicFilingSortEnum

Sort keys for ``GET /filings``.

A single primary sort key plus the ``id`` tiebreak (Decision 5). None of these is
index-backed, so a sorted variant sorts the whole matching set; the default (no
``sort``) is the id-ordered keyset walk.


## Values

| Name                | Value               |
| ------------------- | ------------------- |
| `Status`            | status              |
| `CountryCode`       | countryCode         |
| `StateCode`         | stateCode           |
| `StartDate`         | startDate           |
| `EndDate`           | endDate             |
| `DateFiled`         | dateFiled           |
| `Amount`            | amount              |
| `TotalTaxLiability` | totalTaxLiability   |