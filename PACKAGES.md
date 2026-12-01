# gell Packages

## Core

The framework itself and the building blocks that most other packages depend on.

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-state` | 1.0.0 | 1.0.0 | ESM | Object state management (snapshots, partial snapshots, attributes) |
| `gell-future` | 1.0.0 | 1.0.0 | ESM | "Future" features incubated ahead of inclusion elsewhere |
| `gell-streamz` | 0.2.0 | 0.2.0 | ESM | Stream processing (in the `gell-stream` directory) |
| `gell-dependency` | 1.0.0 | 1.0.0 | ESM | Dependency injection |
| `gell-domain` | 1.1.2 | 1.1.2 | ESM | Domain modeling: types, events and rules |
| `gell-session` | 1.12.0 | 1.12.0 | CommonJS | Time-based (lifecycle) entities; the successor to `gell-event` |
| `gell-dispatch` | 0.0.1 | 0.0.1 | CommonJS | Event dispatch bus and middleware _(promote too)_ |
| `gell-registry` | 0.3.0 | 0.3.0 | CommonJS | Registry of named definitions, such as a store's named queries and operations |
| `gell-metadata` | unpublished | 0.0.1 | CommonJS | Metadata snapshots and registries for types, events, rules and jobs |
| `gell-namespace` | 0.1.0 | 0.1.0 | CommonJS | ECOSYSTEM, APPLICATION and TENANT sessions, and the middleware that scopes types to them _(promote too)_ |
| `gell-runtime` | 0.7.0 | 0.7.0 | CommonJS | Node.js runtimes for gell _(promote too)_ |
| `gell-test` | unpublished | 0.0.1 | CommonJS | Testing support and scenarios _(promote too)_ |
| `gell-discover` | unpublished | — | CommonJS | Type discovery for Node.js and webpack builds _(promote)_ |
| `gell-stereotype` | unpublished | — | CommonJS | Reusable domain stereotypes with their dispatch and middleware _(promote)_ |
| `gell-event` | 0.0.3 | 0.0.3 | CommonJS | Event-based systems; **deprecated** in favor of `gell-session` |
| `gell-node` | unpublished | — | CommonJS | Node.js integration tests only |

## Feature

Reusable application capabilities built on the core.

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-actor` | unpublished | 0.0.1 | — | Anything that acts on a system, mainly users, kept apart from identity management (brainstorm stage) |
| `gell-calendar` | 0.0.1 | 0.0.1 | CommonJS | Date ranges and time periods _(promote too)_ |
| `gell-schedule` | 0.3.2 | 0.3.2 | CommonJS | Time-based scheduling _(promote too)_ |
| `gell-job` | 0.4.0 | 0.4.0 | CommonJS | Long-running processes (jobs) _(promote too)_ |
| `gell-workflow` | unpublished | — | CommonJS | Workflows, stored in DynamoDB _(promote)_ |
| `gell-search` | 0.0.1 | 0.0.1 | CommonJS | Application search: schema, indexer, engine and reindexing _(promote too)_ |
| `gell-metrics` | unpublished | 0.0.1 | CommonJS | Operational metrics _(promote too)_ |
| `gell-visibility` | 0.0.2 | 0.0.2 | CommonJS | Visibility into system performance |
| `gell-messaging` | 1.2.3 | 1.2.3 | CommonJS | In-application messages between users |
| `gell-mail` | unpublished | — | CommonJS | Outbox for email sent by events: queued in the event's transaction, sent after commit _(promote)_ |
| `gell-document` | unpublished | — | CommonJS | Documents; the promote version handles e-signature (SignWell) templates, requests and signed PDFs _(promote too)_ |
| `gell-org` | 0.7.0 | 0.7.0 | CommonJS | Organization hierarchies |
| `gell-conference` | unpublished | 0.0.1 | CommonJS | Multi-participant sessions: a set of related sessions forming one logical session |
| `gell-notate` | unpublished | 0.0.1 | — | Notation for gell sessions |
| `gell-ecosystem` | 0.11.0 | 0.11.0 | CommonJS | Managing gell-based ecosystems |
| `gell-ecosystem-server` | 0.4.0 | 0.4.0 | CommonJS | HTTP interface for managing ecosystems |
| `gell-community` | unpublished | — | — | Communities, channels and a marketplace (no package.json) |
| `gell-evolve` | unpublished | — | CommonJS | Evolving systems through an HTTP API (no package.json) |

## Web

Browser applications, HTTP and the protocols around them.

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-web` | 0.6.0 | 0.6.0 | CommonJS | Browser applications: identity, members, users, stores and the handler bus _(promote too)_ |
| `gell-auth` | unpublished | — | Mixed | Authentication and authorization built on `next-auth` _(promote)_ |
| `gell-identity` | unpublished | 0.0.1 | CommonJS | Identities |
| `gell-http` | 0.8.0 | 0.8.0 | CommonJS | HTTP-based systems |
| `gell-cookie` | 0.4.0 | 0.4.0 | CommonJS | Cookies |
| `gell-jwt` | unpublished | 0.0.1 | — | JSON Web Tokens |
| `gell-ws` | 0.4.0 | 0.4.0 | CommonJS | WebSocket back ends |
| `gell-graphql` | 0.1.0 | 0.1.0 | CommonJS | GraphQL |

## Integration

Adapters for external services, platforms and file formats.

### AWS

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-aws` | 2.0.0 | 2.0.0 | CommonJS | AWS infrastructure: API Gateway, CloudWatch, Cognito, ECS, Lambda, Route 53 |
| `gell-aws-api` | unpublished | 0.0.1 | — | APIs built with AWS services |
| `gell-aws-dynamodb` | 1.0.1 | 1.0.1 | CommonJS | DynamoDB _(promote too)_ |
| `gell-aws-lambda` | 0.4.0 | 0.4.0 | CommonJS | AWS Lambda |
| `gell-aws-s3` | unpublished | 0.0.1 | — | S3 _(promote too)_ |
| `gell-aws-ses` | 0.2.1 | 0.2.1 | CommonJS | Simple Email Service |
| `gell-aws-sns` | 0.2.0 | 0.2.0 | CommonJS | SNS |
| `gell-aws-sqs` | 0.3.0 | 0.3.0 | CommonJS | SQS |
| `gell-function` | unpublished | — | — | Lambda functions (no package.json) |
| `gell-chime` | unpublished | — | CommonJS | Amazon Chime _(promote)_ |

### Google

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-google` | unpublished | 0.0.1 | CommonJS | Google APIs |
| `gell-google-calendar` | 0.1.0 | 0.1.0 | CommonJS | Google Calendar |
| `gell-google-maps` | 0.1.0 | 0.1.0 | CommonJS | Google Maps Platform |

### Other

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-openai` | unpublished | 0.0.1 | CommonJS | OpenAI platform |
| `gell-stripe` | 0.1.0 | 0.1.0 | CommonJS | Stripe payments |
| `gell-quickbooks` | unpublished | 0.0.1 | CommonJS | QuickBooks Online |
| `gell-sendgrid` | 1.0.1 | 1.0.1 | CommonJS | Twilio SendGrid |
| `gell-livechat` | 0.1.0 | 0.1.0 | CommonJS | LiveChat |
| `gell-lessonspace` | 0.0.1 | 0.0.1 | CommonJS | LessonSpace |
| `gell-bitbucket` | unpublished | 0.0.1 | CommonJS | Bitbucket |
| `gell-netlify` | unpublished | 1.0.0 | CommonJS | Netlify |
| `gell-docker` | 2.4.0 | 2.4.0 | CommonJS | Docker containers, images, networks and volumes |
| `gell-knex` | 0.0.2 | 0.0.2 | CommonJS | SQL databases through knex |
| `gell-fs` | 0.3.1 | 0.3.1 | CommonJS | The local filesystem |
| `gell-xlsx` | 0.0.1 | 0.0.1 | — | Excel documents |

## Game

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-game` | 3.5.0 | 3.5.0 | CommonJS | Game sequences: games, players, sessions and tables |

## Other

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell-promote` | unpublished | 0.0.1 | Mixed | New or experimental features and bug fixes, ahead of promotion into their home packages |
| `gell-monorepo` | unpublished | — | — | Workspace for cross-package features and integration testing (not a library) |

## Legacy

| Package | npm | Local | Module | Summary |
| --- | --- | --- | --- | --- |
| `gell` | 1.18.0 | 1.18.0 | CommonJS | Minimal orchestration framework; the original package most others still depend on _(promote too)_ |
| `gell-legacy` | unpublished | 0.0.1 | CommonJS | Retired code, kept for projects that still depend on it |
