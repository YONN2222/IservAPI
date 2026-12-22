# Changelog

## 1.6.1 - 2026-12-22

### Fixed

- The CommonJS build threw `got.default.extend is not a function` on every `IServAPI.connect()`.
- `calendar.getEvents()` and `calendar.getPluginEvents()` failed with HTTP 404 because IServ replaced the calendar feeds. They now use the current routes.
- `users.getProfilePictureBuffer()` with a width and height failed with HTTP 404. It now uses the current avatar route.
- Profile pictures are returned as a real `Buffer` instead of a plain `Uint8Array`, so SVG detection and the `.webp` file extension work again.
- `email.sendEmail()` with `smtpsPort: 587` always failed because it expected TLS from the first byte. It now uses STARTTLS and refuses to send if the server does not offer it.
- `messenger.listenForMessages()` waits 5 seconds before polling again after a failed sync instead of retrying immediately.

### Changed

- Updated dependencies, including nodemailer 10 and got 16, to fix known security vulnerabilities.
- `webdav` 5.12.0 is excluded because it pins a vulnerable `minimatch` version.

## 1.6.0 - 2026-11-12

### Added

- Two-factor authentication: `IServAPI.connect(url, user, password, { twoFactorCode, twoFactorSecret })`. `twoFactorCode` is a 6-digit code or a function returning one; `twoFactorSecret` is the authenticator's Base32 secret and generates the code automatically.
- `IServTwoFactorRequiredError`, thrown when the account needs a second factor and none was given.
- `ConnectOptions` type.

## 1.5.0 - 2026-11-09

### Added

- `users.searchDirectory(query, limit?)` returns users from the recipient autocomplete as structured entries with name, email, short code and roles.
- `parseAutocompleteExtra()` and the `DirectoryUser` type for reading the short code and roles out of IServ's autocomplete entries.
- `ForumService` available as `api.forum` with `listForums()`, `listTopics()`, `getTopic()`, `markAllAsRead()` and `markForumAsRead()`.
- README documentation for the forum and directory search functions.

### Changed

- Updated dependencies (dayjs, undici, vitest, Biome).

## 1.4.5 - 2026-08-17

### Changed

- Updated Dependencies to their latest version

## 1.4.4 - 2026-07-19

### Changed

- Updated Dependencies to their latest version


## 1.4.3 - 2026-06-24

### Changed

- Updated Dependencies to their latest version

## 1.4.2 - 2026-05-27

### Fixed
- Fixed login failing with `Login failed! Session was not established`.
- Updated authentication to support IServ's newer app login flow.
- Added handling for IServ's post-login redirect through `/iserv/app/authentication/redirect`.

## 1.4.1 - 2026-05-14

### Added

- Added `api.messenger.listenForMessages(callback, options?)` for real-time message listening via Matrix long-polling. The callback receives the `MessageEvent` and a `stop()` function to stop listening from within the callback.

### Changed

- `Message.senderName` and `RoomLastMessage.senderName` are now always `string` instead of `string | null`. When no display name is available, the Matrix user ID is used as fallback.

## 1.4.0 - 2026-05-13

### Added

- Added Messenger direct-message creation with `api.messenger.createDirectMessage(matrixId)`.
- Added Messenger room leaving with `api.messenger.leaveRoom(roomId)`.
- Added Messenger reactions with `api.messenger.reactToMessage(roomId, eventId, emoji)` and `api.messenger.reactToMessageByName(name, eventId, emoji)`.
- Added Messenger message editing, replying, reaction removal, and message deletion with `editMessage`, `replyToMessage`, `removeReaction`, and `deleteMessage`.
- Added `api.users.searchMessengerRecipients(query, limit?)` to find IServ messenger recipients for direct-message creation.

### Changed

- Messenger login now uses IServ's `/iserv/messenger/authenticate` flow instead of direct Matrix password login.
- Documented the new Messenger APIs in the README.

## 1.3.2 - 2026-05-12

### Added

- Added `api.email.markAsUnread(uid, mailbox?)` to mark an email as unread.
- Added `api.email.markAsRead(uid, mailbox?)` to mark an email as read.

## 1.3.1 - 2026-05-11

### Changed

- Replaced `date-fns` with `dayjs` for calendar date formatting to reduce the package dependency size.

## 1.3.0 - 2026-05-11

### Added

- Added support for sending Messenger messages with `api.messenger.sendMessage(roomId, body)` and `api.messenger.sendMessageByName(name, body)`.
