# TrustPe --- Device Pairing Flow

## 1. Overview

TrustPe uses device pairing to establish a trusted relationship between
a **Primary Device** and a **Payment Device**.

Device registration and device pairing are separate operations:

-   **Authentication** establishes the user's identity/session.
-   **Device Registration** registers the current physical device
    against the authenticated user.
-   **Device Pairing** establishes a trusted relationship between two
    already-registered devices.
-   **Payment Requests** are created from the Primary Device and
    approved/completed through the paired Payment Device.

The pairing mechanism supports two methods:

1.  QR-code scanning
2.  Manual pairing-code entry

Both methods use the same backend pairing workflow. The difference is
only how the Payment Device obtains the pairing credentials.

------------------------------------------------------------------------

## 2. Device Roles

### 2.1 Primary Device

The Primary Device is the device that initiates payment requests.

Responsibilities:

-   Scan merchant QR codes.
-   Create payment requests.
-   Send payment requests to trusted Payment Devices.
-   Manage trusted Payment Devices.
-   Does not need to contain the user's bank/payment credentials.

Example:

``` text
User scans merchant QR
        ↓
Primary Device creates payment request
        ↓
TrustPe routes request to Payment Device
```

### 2.2 Payment Device

The Payment Device is the trusted device that approves payment requests
and performs the actual payment.

Responsibilities:

-   Receive payment requests.
-   Review payment details.
-   Approve or reject requests.
-   Perform the actual payment through the configured payment mechanism.

------------------------------------------------------------------------

## 3. High-Level Architecture

``` text
                    ┌──────────────────────┐
                    │    Authenticated     │
                    │        User          │
                    └──────────┬───────────┘
                               │
                    ┌──────────▼───────────┐
                    │   Registered Device  │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
        ┌────────▼────────┐         ┌────────▼────────┐
        │  Primary Device │         │ Payment Device  │
        │                 │         │                 │
        │ Sends Requests  │         │ Approves/Pays   │
        └────────┬────────┘         └────────┬────────┘
                 │                           │
                 │       Pairing Flow        │
                 └─────────────┬─────────────┘
                               │
                      ┌────────▼────────┐
                      │ Pairing Session │
                      │    Temporary    │
                      └────────┬────────┘
                               │
                         Pair Successful
                               │
                      ┌────────▼────────┐
                      │   Device Pair   │
                      │    Permanent    │
                      └─────────────────┘
```

------------------------------------------------------------------------

# 4. Database Tables

The pairing flow primarily uses two pairing-specific tables.

## 4.1 `pairing_session`

`pairing_session` represents a temporary attempt to establish a pairing.

Typical fields:

``` text
id
primary_device_id
pairing_code
status
expires_at
created_at
updated_at
```

Possible statuses:

``` text
PENDING
COMPLETED
EXPIRED
CANCELLED
```

Responsibilities:

-   Associate a pairing attempt with the Primary Device.
-   Store the temporary pairing credential/reference.
-   Track expiration.
-   Prevent reuse of completed/expired sessions.
-   Act as the temporary source of truth while pairing is in progress.

A completed temporary session can be deleted after the permanent
`device_pair` record has been successfully created.

------------------------------------------------------------------------

## 4.2 `device_pair`

`device_pair` represents the permanent trusted relationship between
devices.

Typical fields:

``` text
id
primary_device_id
payment_device_id
status
paired_at
created_at
updated_at
```

Possible statuses:

``` text
ACTIVE
REVOKED
SUSPENDED
```

Responsibilities:

-   Store the Primary Device.
-   Store the Payment Device.
-   Represent the active trusted relationship.
-   Support future device-pair management.
-   Prevent conflicting or duplicate active pairings.

`device_pair` is the authoritative source for an established device
relationship.

------------------------------------------------------------------------

# 5. Pairing Lifecycle

``` text
Device Registration
        ↓
Primary Device registered
        ↓
Generate Pairing Session
        ↓
QR + Pairing Code displayed
        ↓
Payment Device opens Pair Device
        ↓
QR Scan OR Manual Code
        ↓
Authenticate Request
        ↓
Validate Payment Device
        ↓
Validate Pairing Session
        ↓
Check Existing Pairing
        ↓
Create Permanent Device Pair
        ↓
Complete Pairing Session
        ↓
Delete Temporary Session
        ↓
Pairing Successful
```

------------------------------------------------------------------------

# 6. Preconditions

Before pairing starts:

1.  The user must be authenticated.
2.  The Primary Device must already be registered.
3.  The Payment Device must already be registered.
4.  The current device must belong to the authenticated user/account
    context.
5.  The device role must be valid for the requested operation.
6.  Existing active pairings must not violate the pairing business
    rules.

Device registration must remain separate from pairing.

------------------------------------------------------------------------

# 7. Pairing Code Generator API

## Endpoint

``` http
POST /pairing/generate
```

The exact endpoint name can follow the project's API convention.

## Purpose

Called by the Primary Device to create a temporary pairing session.

The response provides the credentials that the Payment Device will use
to connect.

Conceptually:

``` text
Primary Device
      │
      │ POST /pairing/generate
      ▼
Authenticate User
      │
      ▼
Validate Device
      │
      ▼
Validate Device Role
      │
      ▼
Generate Secure Pairing Code
      │
      ▼
Create Pairing Session
      │
      ▼
Generate QR Payload
      │
      ▼
Return Pairing Credentials
```

------------------------------------------------------------------------

# 8. Pairing Code Generator --- Detailed Flow

## Step 1 --- Authenticate User

The authentication middleware validates the user's session/token.

If authentication fails:

``` text
401 Unauthorized
```

The pairing service should not execute business logic for an
unauthenticated request.

------------------------------------------------------------------------

## Step 2 --- Validate Device

Validate that the device:

-   Exists.
-   Is registered.
-   Belongs to the authenticated user.
-   Is active.
-   Matches the authenticated/current device context.

The backend should not blindly trust a client-supplied device ID.

------------------------------------------------------------------------

## Step 3 --- Validate Device Role

Only a Primary Device can generate a pairing session.

``` text
PRIMARY
   ↓
Allowed

PAYMENT
   ↓
Rejected
```

------------------------------------------------------------------------

## Step 4 --- Generate Pairing Code

Generate a cryptographically secure random pairing code.

Example presentation:

``` text
7K3P 9M2D
```

The display format is for usability.

The underlying value must be unpredictable and sufficiently random.

Do not derive the pairing code from:

``` text
user ID
device ID
timestamp
incrementing values
phone number
```

------------------------------------------------------------------------

## Step 5 --- Create Pairing Session

Create a temporary record:

``` text
primary_device_id = current device
status            = PENDING
pairing_code      = generated code
expires_at        = current time + configured TTL
```

Example:

``` json
{
  "primaryDeviceId": "primary-device-id",
  "pairingCode": "7K3P9M2D",
  "status": "PENDING",
  "expiresAt": "2026-08-10T12:05:00Z"
}
```

------------------------------------------------------------------------

## Step 6 --- Generate QR Payload

The QR code should contain a secure pairing reference/payload.

Conceptually:

``` json
{
  "type": "TRUSTPE_PAIRING",
  "sessionId": "<session-id>",
  "code": "<secure-pairing-reference>"
}
```

Do not put sensitive credentials such as:

-   Authentication tokens
-   Passwords
-   Payment credentials
-   UPI PIN
-   Permanent device secrets

inside the QR payload.

------------------------------------------------------------------------

## Step 7 --- Return Response

Example:

``` json
{
  "success": true,
  "data": {
    "sessionId": "pairing-session-id",
    "pairingCode": "7K3P9M2D",
    "expiresAt": "2026-08-10T12:05:00Z",
    "qrPayload": "<secure-pairing-payload>"
  }
}
```

------------------------------------------------------------------------

# 9. Payment Device Pairing

The Payment Device provides two connection methods:

``` text
┌──────────────────────────────┐
│ Scan QR │ Enter Code Manually│
└──────────────────────────────┘
```

Both eventually invoke the same backend pairing operation.

------------------------------------------------------------------------

## 9.1 QR Pairing

``` text
Payment Device
      ↓
Open Scanner
      ↓
Scan Primary Device QR
      ↓
Extract Pairing Reference
      ↓
POST /pairing/connect
      ↓
Backend Validation
      ↓
Create Device Pair
```

------------------------------------------------------------------------

## 9.2 Manual Pairing

``` text
Payment Device
      ↓
Enter Pairing Code
      ↓
Basic Client Validation
      ↓
POST /pairing/connect
      ↓
Resolve Pairing Session
      ↓
Backend Validation
      ↓
Create Device Pair
```

The backend must not trust client-side validation.

------------------------------------------------------------------------

# 10. Pairing Connect API

## Endpoint

``` http
POST /pairing/connect
```

## Purpose

Called by the Payment Device to consume a valid pairing session and
establish a permanent device relationship.

Example request:

``` json
{
  "pairingCode": "7K3P9M2D",
  "deviceId": "<payment-device-id>"
}
```

For QR pairing, the request may contain the session/reference extracted
from the QR payload instead.

------------------------------------------------------------------------

# 11. Pairing Connect --- Complete Flow

``` text
Payment Device
      │
      │ Pairing Code / QR Payload
      ▼
Authenticate Request
      │
      ▼
Validate Payment Device
      │
      ▼
Validate Device Ownership
      │
      ▼
Resolve Pairing Session
      │
      ▼
Validate Session
      │
      ├── Not Found ──────► Reject
      ├── Expired ────────► Reject
      ├── Used ───────────► Reject
      └── Cancelled ──────► Reject
      │
      ▼
Validate Primary Device
      │
      ▼
Check Existing Device Pair
      │
      ├── Conflict ───────► Reject
      │
      └── No Conflict
              │
              ▼
       Create device_pair
              │
              ▼
       Complete Session
              │
              ▼
       Delete Temp Session
              │
              ▼
       Return Success
```

------------------------------------------------------------------------

# 12. Detailed Pairing Validation

## 12.1 Authentication

The Payment Device must have a valid authenticated session.

``` text
Invalid / Missing Authentication
             ↓
       401 Unauthorized
```

------------------------------------------------------------------------

## 12.2 Payment Device Validation

Validate:

``` text
device exists
AND
device is registered
AND
device is active
AND
device belongs to authenticated user/account
AND
device role = PAYMENT
```

If the device is not a Payment Device, reject the request.

------------------------------------------------------------------------

# 13. Pairing Session Validation

Resolve the temporary session using the supplied pairing credential.

A valid session must satisfy:

``` text
session exists
AND
session.status = PENDING
AND
session.expires_at > current_time
```

If any condition fails, the pairing request must be rejected.

------------------------------------------------------------------------

# 14. Existing Pairing Validation

This is a mandatory validation before creating `device_pair`.

The backend must check the permanent `device_pair` table.

Conceptually:

``` sql
SELECT *
FROM device_pair
WHERE
    status = 'ACTIVE'
    AND (
        primary_device_id = :primaryDeviceId
        OR
        payment_device_id = :paymentDeviceId
    );
```

The exact query depends on the finalized pairing cardinality.

The important rule is:

> Never create a new active pairing without checking existing active
> relationships.

------------------------------------------------------------------------

# 15. Recommended Pairing Cardinality

The current TrustPe model can support:

``` text
                 ┌── Payment Device A
                 │
Primary Device ──┼── Payment Device B
                 │
                 └── Payment Device C
```

This means:

-   One Primary Device can have multiple Payment Devices.
-   A Payment Device should normally have only one active Primary
    relationship.

Therefore, the critical conflict check is:

``` text
Is this Payment Device already actively paired?
```

If yes:

``` text
Reject pairing
```

Example:

``` text
Payment Device A
       │
       ▼
Primary Device A
```

Attempting:

``` text
Payment Device A
       │
       ▼
Primary Device B
```

should be rejected unless the product explicitly supports re-pairing or
multi-primary relationships.

------------------------------------------------------------------------

# 16. Creating the Permanent Pair

After all validations succeed:

``` text
INSERT INTO device_pair
```

Example:

``` json
{
  "primaryDeviceId": "<primary-device-id>",
  "paymentDeviceId": "<payment-device-id>",
  "status": "ACTIVE",
  "pairedAt": "<current-time>"
}
```

The resulting `device_pair` becomes the source of truth for future
trusted-device operations.

------------------------------------------------------------------------

# 17. Completing the Pairing Session

After successful creation of `device_pair`:

``` text
pairing_session.status = COMPLETED
```

If `pairing_session` is strictly temporary:

``` text
PENDING
   ↓
COMPLETED
   ↓
DELETE
```

The deletion must occur only after the permanent pairing has been
successfully persisted.

Never delete the session before `device_pair` creation succeeds.

------------------------------------------------------------------------

# 18. Transaction and Concurrency

The following operations should be treated as one atomic business
operation:

``` text
Check Existing Pairing
        ↓
Create device_pair
        ↓
Complete/Delete pairing_session
```

A database transaction is strongly recommended.

Without concurrency protection, two Payment Devices could consume the
same pairing session simultaneously.

Example race condition:

``` text
Request A ── Check session ── Valid
Request B ── Check session ── Valid

Request A ── Create device_pair
Request B ── Create device_pair
```

This could create duplicate/conflicting relationships.

Use appropriate:

-   Database transactions.
-   Atomic state transitions.
-   Unique indexes/constraints.
-   Concurrency-safe session consumption.

------------------------------------------------------------------------

# 19. Atomic Session Consumption

Where supported, avoid an unsafe sequence of:

``` text
SELECT session
UPDATE session
```

Prefer an atomic transition:

``` text
UPDATE pairing_session
SET status = 'COMPLETED'
WHERE
    id = ?
    AND status = 'PENDING'
    AND expires_at > NOW()
```

Then verify that exactly one record was affected.

This prevents the same pairing session from being consumed multiple
times.

------------------------------------------------------------------------

# 20. Error Handling

## Invalid Pairing Code

``` http
400 Bad Request
```

``` json
{
  "code": "INVALID_PAIRING_CODE",
  "message": "The pairing code is invalid."
}
```

## Expired Pairing Code

``` json
{
  "code": "PAIRING_CODE_EXPIRED",
  "message": "The pairing code has expired. Generate a new code on the Primary Device."
}
```

## Already Used Session

``` json
{
  "code": "PAIRING_SESSION_USED",
  "message": "This pairing session has already been used."
}
```

## Device Already Paired

``` json
{
  "code": "DEVICE_ALREADY_PAIRED",
  "message": "This Payment Device is already paired with another Primary Device."
}
```

## Invalid Device Role

``` json
{
  "code": "INVALID_DEVICE_ROLE",
  "message": "Only a registered Payment Device can complete this pairing."
}
```

## Device Not Registered

``` json
{
  "code": "DEVICE_NOT_REGISTERED",
  "message": "Register this device before pairing."
}
```

------------------------------------------------------------------------

# 21. Successful Pairing Response

Example:

``` json
{
  "success": true,
  "message": "Device paired successfully.",
  "data": {
    "pairId": "<device-pair-id>",
    "primaryDeviceId": "<primary-device-id>",
    "paymentDeviceId": "<payment-device-id>",
    "status": "ACTIVE",
    "pairedAt": "2026-08-10T12:10:00Z"
  }
}
```

The Payment Device can then continue into the application flow.

------------------------------------------------------------------------

# 22. Post-Pairing Client Flow

After a successful response:

``` text
Payment Device
      ↓
Pairing Success
      ↓
Update Local Secure Storage
      ↓
Refresh Pairing State
      ↓
Application Stack
      ↓
Home Screen
```

Local secure storage may contain:

``` text
deviceId
authentication/session state
pairId / local pairing metadata
```

The backend remains authoritative.

------------------------------------------------------------------------

# 23. Secure Storage

Secure storage can be used to remember:

``` text
User authentication state
Registered device ID
Local pairing metadata
```

However, local state must not be treated as the final source of truth.

Backend remains authoritative for:

``` text
Device Registration
Device Ownership
Device Pairing
Pair Status
Device Revocation
```

------------------------------------------------------------------------

# 24. Security Requirements

## Pairing Code

Pairing codes should:

-   Be cryptographically random.
-   Have a short TTL.
-   Be single-use.
-   Have sufficient entropy.
-   Not contain predictable identifiers.
-   Be rate limited.
-   Never expose permanent credentials.

## API Security

Both endpoints must require authentication:

``` text
POST /pairing/generate
POST /pairing/connect
```

Anonymous users must not be able to:

-   Generate pairing sessions.
-   Consume pairing sessions.
-   Query pairing sessions.
-   Establish device relationships.

## Rate Limiting

Apply rate limiting to pairing endpoints.

Particularly protect manual code entry against brute-force attempts.

Potential limits:

``` text
Per user
Per device
Per IP
Per pairing session
```

------------------------------------------------------------------------

# 25. Logging and Observability

Do not log:

``` text
Full pairing codes
Authentication tokens
Payment credentials
Sensitive QR payloads
```

Recommended events:

``` text
PAIRING_SESSION_CREATED
PAIRING_ATTEMPTED
PAIRING_REJECTED
PAIRING_SESSION_EXPIRED
PAIRING_COMPLETED
DEVICE_ALREADY_PAIRED
PAIRING_REVOKED
```

Safe metadata can include:

``` text
userId
deviceId
sessionId
pairId
timestamp
result
failure reason
```

------------------------------------------------------------------------

# 26. Recommended Backend Module

Pairing should be a dedicated backend module rather than being
implemented directly inside the Device module.

Recommended structure:

``` text
src/
└── modules/
    ├── auth/
    ├── user/
    ├── device/
    ├── pairing/
    │   ├── pairing.controller.ts
    │   ├── pairing.service.ts
    │   ├── pairing.repository.ts
    │   ├── pairing.validation.ts
    │   ├── pairing.routes.ts
    │   ├── pairing.constants.ts
    │   └── pairing.types.ts
    ├── payment/
    └── notification/
```

### Device Module

Responsible for:

``` text
Device registration
Device information
Device lifecycle
Device status
```

### Pairing Module

Responsible for:

``` text
Pairing session
Pairing code generation
QR pairing
Manual pairing
Pair validation
Device relationship
Pair lifecycle
Pair revocation
```

The Pairing module can consume the Device module's service/repository
for device validation.

------------------------------------------------------------------------

# 27. Complete End-to-End Example

## Step 1 --- Registered Devices

The user has:

``` text
Device A
Role: PRIMARY

Device B
Role: PAYMENT
```

Both devices have already completed device registration.

------------------------------------------------------------------------

## Step 2 --- Generate Pairing Session

Primary Device calls:

``` http
POST /pairing/generate
```

Backend creates:

``` text
pairing_session
-----------------------------
primary_device_id = Device A
pairing_code      = 7K3P9M2D
status            = PENDING
expires_at        = ...
```

------------------------------------------------------------------------

## Step 3 --- Display Credentials

Primary Device displays:

``` text
┌─────────────────────┐
│       QR CODE       │
│                     │
│                     │
└─────────────────────┘

7K3P 9M2D
```

------------------------------------------------------------------------

## Step 4 --- Payment Device Connects

Payment Device either:

``` text
Scan QR
```

or:

``` text
Enter 7K3P9M2D
```

------------------------------------------------------------------------

## Step 5 --- Connect API

Payment Device calls:

``` http
POST /pairing/connect
```

------------------------------------------------------------------------

## Step 6 --- Backend Validation

Backend validates:

``` text
Authentication
      ↓
Payment Device
      ↓
Device Ownership
      ↓
Device Role
      ↓
Pairing Session
      ↓
Session Status
      ↓
Session Expiration
      ↓
Primary Device
      ↓
Existing Pairing
```

------------------------------------------------------------------------

## Step 7 --- Create Permanent Relationship

No conflict exists.

Create:

``` text
device_pair
-----------------------------
primary_device_id = Device A
payment_device_id = Device B
status            = ACTIVE
paired_at         = ...
```

------------------------------------------------------------------------

## Step 8 --- Complete Temporary Session

``` text
pairing_session.status = COMPLETED
```

Then delete the temporary session if the application uses deletion-based
cleanup.

------------------------------------------------------------------------

## Step 9 --- Pairing Complete

Final relationship:

``` text
Primary Device A
       │
       │ ACTIVE TRUSTED PAIR
       ▼
Payment Device B
```

The relationship can now be used by future payment-request workflows.

------------------------------------------------------------------------

# 28. State Model

``` text
                    ┌─────────────────┐
                    │ Device Registered│
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Generate Session│
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │     PENDING     │
                    └────────┬────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
             Expired                   Connect
                │                         │
                ▼                         ▼
            EXPIRED                 Validation
                                          │
                              ┌───────────┴───────────┐
                              │                       │
                           Invalid                  Valid
                              │                       │
                              ▼                       ▼
                           REJECTED            Create Pair
                                                      │
                                                      ▼
                                                 COMPLETED
                                                      │
                                                      ▼
                                              Delete Session
```

------------------------------------------------------------------------

# 29. Core Design Principle

The pairing system is a **security-sensitive relationship establishment
workflow**, not simply a QR-code feature.

The trust chain is:

``` text
Authenticated User
        ↓
Registered Device
        ↓
Validated Device Role
        ↓
Temporary Pairing Session
        ↓
Existing Pairing Validation
        ↓
Permanent Device Pair
        ↓
Trusted Device Relationship
        ↓
Future Payment Requests
```

The two pairing tables have clearly different responsibilities:

``` text
pairing_session
        │
        └── Temporary intent to pair


device_pair
        │
        └── Permanent trusted relationship
```

This separation should be preserved throughout the backend architecture.
