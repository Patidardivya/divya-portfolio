# MyTurn | Concurrent ticket creation

The [original backend](https://github.com/Patidardivya/MyTurn/tree/4370170) allowed duplicate numbers. The [tested fix](https://github.com/Patidardivya/MyTurn/pull/1) is on branch fix/unique-queue-tokens at commit 19d46c7. These are local results, not production measurements.

| Scenario | Requests | HTTP 201 | Stored rows | Distinct tokens |
| --- | ---: | ---: | ---: | ---: |
| Original, concurrent joins | 20 | 20 | 20 | 20 |
| Original, forced collision | 2 | 2 | 2 | 1 |
| Fixed, concurrent joins | 20 | 20 | 20 | 20 |
| Fixed, forced collision | 2 | 2 | 2 | 2 |
| Fixed, all five attempts collide | 1 | 0 | 0 | 0 |

The database now enforces a unique pair of queue ID and ticket number. The endpoint retries only that conflict, up to five attempts. If all attempts collide, it returns HTTP 503 without saving a ticket. On the original test database the migration retained all 22 records, preserved the earliest number and renumbered the later duplicate using its ticket ID. All 22 numbers were distinct afterward.

## Reproduce the fixed tests

Use a disposable local PostgreSQL database. Set DATABASE_URL to this database and JWT_SECRET to a temporary secret. From the backend folder at commit 19d46c7, run

    npm ci
    npx prisma generate
    npx prisma migrate deploy
    node -r ts-node/register/transpile-only tests/queue-tokens.cjs

The [test script](./queue-test.txt) creates a new queue and test users on each run. It mounts the authenticated Express ticket router locally with Socket.IO emissions stubbed. The first batch sends 20 concurrent requests. The second forces the first two random draws to match, then provides a different value for the retry. The final request repeats a used value five times. Assertions check response codes, saved rows, token uniqueness and retry counts. Tested with PostgreSQL 17.12 and Prisma 5.22.
