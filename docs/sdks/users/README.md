# Tenanted.Users

## Overview

### Available Operations

* [listUsersUsersGet](#listusersusersget) - List organization users

## listUsersUsersGet

List the people attached to one organization: its members, plus anyone who has been invited and has not accepted yet (`status` `PENDING`). Rows are ordered by email. Requires a user credential (an API key is rejected) that is an Owner or Admin of the organization. Select a client organization with `Organization-Id`; omit `Organization-Id` when the bearer is an Owner or Admin of exactly one portfolio to list the partner firm team instead. Pass `limit` and the opaque `cursor` from a prior response's `nextCursor` to page forward; `hasMore` is false on the last page.

### Example Usage

<!-- UsageSnippet language="php" operationID="list_users_users_get" method="get" path="/users" example="default" -->
```php
declare(strict_types=1);

require 'vendor/autoload.php';

use KintsugiTax\SDK;
use KintsugiTax\SDK\Models\Operations;

$sdk = SDK\SDK::builder()->build();

$request = new Operations\ListUsersUsersGetRequest(
    organizationId: 'orgn_12345',
    connectionId: 'conn_12345',
    entityId: 'realm_12345',
    entitySource: 'QUICKBOOKS',
);
$requestSecurity = new Operations\ListUsersUsersGetSecurity(
    httpBearer: '<YOUR_BEARER_TOKEN_HERE>',
);

$response = $sdk->tenanted->users->listUsersUsersGet(
    request: $request,
    security: $requestSecurity
);

if ($response->orgUserPage !== null) {
    // handle response
}
```

### Parameters

| Parameter                                                                                    | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `$request`                                                                                   | [Operations\ListUsersUsersGetRequest](../../Models/Operations/ListUsersUsersGetRequest.md)   | :heavy_check_mark:                                                                           | The request object to use for the request.                                                   |
| `security`                                                                                   | [Operations\ListUsersUsersGetSecurity](../../Models/Operations/ListUsersUsersGetSecurity.md) | :heavy_check_mark:                                                                           | The security requirements to use for the request.                                            |

### Response

**[?Operations\ListUsersUsersGetResponse](../../Models/Operations/ListUsersUsersGetResponse.md)**

### Errors

| Error Type                                     | Status Code                                    | Content Type                                   |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 400, 401, 403, 404, 422                        | application/json                               |
| \KintsugiTax\SDK\Models\Tenanted\ErrorEnvelope | 503                                            | application/json                               |
| Errors\APIException                            | 4XX, 5XX                                       | \*/\*                                          |