# MyTurn | Concurrent ticket creation

Tested [MyTurn at 4370170](https://github.com/Patidardivya/MyTurn/tree/4370170) with PostgreSQL 17.12 and Prisma 5.22. The local Express server mounted the original authenticated ticket router at /tickets. Socket.IO emissions used a stub. This test covered ticket creation and persistence.

| Scenario | Requests | HTTP 201 | Stored rows | Distinct tokens |
| --- | ---: | ---: | ---: | ---: |
| Normal generation | 20 | 20 | 20 | 20 |
| Forced collision | 2 | 2 | 2 | 1 |

Each batch used different users in one queue. The second batch temporarily fixed Math.random to 0.123456. Both records had the same token. A successful normal batch does not establish uniqueness. The controller generates the number before the transaction, and the schema has no uniqueness constraint on the queue and token pair.

Proposed fix: enforce uniqueness on (queueId, ticketNumber), then generate a fresh number and retry on a uniqueness conflict with a bounded retry count. Test the retry with a controlled sequence that repeats a number once and then returns a different value.

## Reproduce

Use a fresh, disposable local PostgreSQL database. The script creates fixtures and leaves them in the database. Set DATABASE_URL to that database and JWT_SECRET to a temporary test secret. Save the [test script](./queue-test.txt) as report.cjs in the backend directory of the specified revision.

    npm ci
    npx prisma generate
    npx prisma db push
    node -r ts-node/register/transpile-only report.cjs

The script prints the HTTP success count, stored row count and distinct token count for each batch. Normal random tokens can vary between runs.
