# SCORM runtime adapter

This add-on emulates enough of the SCORM 1.2 and SCORM 2004 runtime APIs to
capture grades from eXeLearning activities. It is *not* a full SCORM LMS — for
example, sequencing and navigation are intentionally not implemented.

## Reader and SCORM state

`loadElpx(bytes)` extracts the files in memory. `renderElpx()` mounts the
shared package reader inside an opaque iframe. The reader resolves relative
links and delivers local assets without registering a service worker.

The course calls `window.API` (SCORM 1.2) or `window.API_1484_11` (SCORM 2004)
synchronously in its own frame. Where the host provides an adapter, the
course saves a snapshot after each successful change and sends the call
over the active document's private port. The reader checks the frame and
opaque origin during setup. The add-on checks the method and arguments
before updating its adapter.

When a learner follows a course link, the reader hands the saved data to
the next page before its scripts run. Each document starts a new SCORM
session on the same attempt, even after Finish or Terminate. The old port
closes when the reader replaces the page or closes the course.

Submit waits for any pending autosave and the latest complete snapshot.
A failed write leaves progress pending for retry. Reloading the entire
add-on does not restore an attempt.

## SCORM 1.2 keys captured

```
cmi.core.score.raw / .min / .max
cmi.core.lesson_status      (passed | failed | completed | incomplete | browsed | not attempted)
cmi.core.lesson_location
cmi.core.session_time
cmi.suspend_data
cmi.interactions.*
cmi.objectives.*
```

## SCORM 2004 keys captured

```
cmi.score.raw / .min / .max / .scaled
cmi.completion_status        (completed | incomplete | not attempted)
cmi.success_status           (passed | failed | unknown)
cmi.location
cmi.session_time
cmi.suspend_data
cmi.interactions.*
cmi.objectives.*
```

## Error semantics

The adapters mimic the SCORM error codes content scripts inspect:

- 0    — no error
- 101  — general exception
- 103  — already initialized (2004)
- 113  — termination after termination (2004)
- 122  — retrieve before initialization (2004)
- 201  — invalid argument
- 301  — not initialized (1.2 GET/SET/COMMIT before LMSInitialize)

`LMSGetErrorString(code)` and `GetErrorString(code)` return human-readable
strings for these codes.

## What we don't do

- **Sequencing**: no `cmi.exit` enforcement, no resume semantics.
- **Server-side state**: each new render starts a fresh attempt. Resuming a
  prior attempt would need the worker to pre-seed `cmi.suspend_data` /
  `cmi.location` from the latest stored attempt.
- **Time tracking**: we record `cmi.session_time` strings if content sets
  them, but we don't compute them ourselves.

## Testing

`apps/web/src/scorm/*.test.ts` cover both adapters and the score normalizer.
The frontend and backend share the normalization rules; the regression suites
must remain in sync.
