# Getting started

Follow the [installation guide](INSTALL.md) to connect DevHub to GitHub.

You can run the pagination example without credentials:

```sh
node --experimental-transform-types src/repository-pagination.example.ts 3
```

It prints `/api/v1/repositories?page=3`. The real endpoint requires an active DevHub session. See the [OpenAPI specification](openapi.yaml) for its response.

Run the example test with `npm test -- repository-pagination.example`.
