# Integration development

Use the provider's official API. Begin with an inventory of endpoints, minimum scopes, pagination, provider-specific limitations and rate budgets. Keep provider requests in a server-side module and pass a typed result to the application service. See `packages/github` for a read connector and `apps/api/repositories.ts` for its orchestration.

1. Bind each connection to an account or workspace. Encrypt its credential and resolve it on the server for each authorized request.
2. Keep the origin fixed for provider APIs. For a user-configured monitor, verify destination authorization, validate all resolved addresses, constrain egress and control redirects before enabling the feature.
3. Normalize identifiers and timestamps while retaining the upstream source. Model unavailable, empty and zero values explicitly.
4. Use bounded pagination, deadlines and response sizes. Retry idempotent reads with backoff. Preserve provider rate signals and redact tokens, headers and sensitive response bodies.
5. For writes, present the exact operation and target to the authorized actor. Bind confirmation to the payload, consume it once and record the outcome. A blocked or failed action needs a readable status.
6. Add unit and browser coverage for failure and success paths. Run a provider verification against an authorized test account before shipping.

A public plugin SDK is planned for Phase 5. Internal package boundaries may change before then.
