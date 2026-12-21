# PublicExemptionStatusEnum

Whether an exemption currently removes tax on matching sales.

Only ``ACTIVE`` applies at calculation time. ``EXPIRED`` and ``DEACTIVATED``
are historical; ``ARCHIVED`` records are not returned by list or by-id reads.


## Values

| Name          | Value         |
| ------------- | ------------- |
| `Active`      | ACTIVE        |
| `Inactive`    | INACTIVE      |
| `Expired`     | EXPIRED       |
| `Deactivated` | DEACTIVATED   |
| `Archived`    | ARCHIVED      |