# PublicConnectionStatusEnum

Whether an integration connection is syncing.

``CONNECTION_ERROR`` means the last sync failed and imported data may be
stale; reconnect or fix credentials before trusting it.


## Values

| Name              | Value             |
| ----------------- | ----------------- |
| `Active`          | ACTIVE            |
| `Inactive`        | INACTIVE          |
| `ConnectionError` | CONNECTION_ERROR  |