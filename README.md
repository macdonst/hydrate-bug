# Hydrate bug

This is to reproduce a bug we found with Hydrate.

## Steps to reproduce.

1. Clone the repo
1. cd your-app
1. npm install
1. arc sandbox
1. Profit!

You should see a stack trace that looks similar to:

```
✓ Found new functions to hydrate!
⚬ Hydrate Hydrating dependencies in 1 path
⚬ Hydrate Hydrated Users/simon.macdonald/Developer/tmp/ack/
× Error: spawn /bin/sh ENOENT
Error:
    at ChildProcess._handle.onexit (node:internal/child_process:285:19)
    at onErrorNT (node:internal/child_process:483:16)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
Error: hydration_error
    at print (/Users/simon.macdonald/Developer/tmp/your-app/node_modules/@architect/hydrate/src/_printer.js:65:23)
    at /Users/simon.macdonald/Developer/tmp/your-app/node_modules/@architect/hydrate/src/actions/install-update.js:34:7
    at exithandler (node:child_process:421:5)
    at ChildProcess.errorhandler (node:child_process:433:5)
    at ChildProcess.emit (node:events:518:28)
    at ChildProcess._handle.onexit (node:internal/child_process:291:12)
    at onErrorNT (node:internal/child_process:483:16)
    at process.processTicksAndRejections (node:internal/process/task_queues:90:21)
```

If you look at this [line](https://github.com/architect/hydrate/blob/ee6b702c3a27e73295cf0cb4072ce645dc0a3ec5/src/actions/install-update.js#L11) you will see we make a call to `dirname`

When `get-index` is hydrated it passes in `src/http/get-index/package.json` which returns `src/http/get-index`.

When `ack` is hydrated it passes in `Users/simon.macdonald/Developer/tmp/ack/package.json` which returns `Users/simon.macdonald/Developer/tmp/ack`.

In both cases `isRoot` is `false` so it creates a [fullPath](https://github.com/architect/hydrate/blob/ee6b702c3a27e73295cf0cb4072ce645dc0a3ec5/src/actions/install-update.js#L17) variable to look up the lambda.

For `get-index` the path is `/Users/simon.macdonald/Developer/tmp/your-app/src/http/get-index` which is correct and the lambda is found.

But in `ack`'s case the full path is `/Users/simon.macdonald/Developer/tmp/your-app/Users/simon.macdonald/Developer/tmp/ack` and the lambda is undefined.




