# gell Packages

## Core

The framework itself and the building blocks that most other packages depend on.

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-state` | 1.0.0 | 1.0.0 | Object state management (snapshots, partial snapshots, attributes) |
| `gell-future` | 1.0.0 | 1.0.0 | "Future" features incubated ahead of inclusion elsewhere |
| `gell-streamz` | 0.2.0 | 0.2.0 | Stream processing (in the `gell-stream` directory) |
| `gell-dependency` | 1.0.0 | 1.0.0 | Dependency injection |
| `gell-domain` | 1.1.2 | 1.1.2 | Domain modeling: types, events and rules |
| `gell-session` | 1.12.0 | 1.12.0 | Time-based (lifecycle) entities; the successor to `gell-event` |
| `gell-dispatch` | 0.0.1 | 0.0.1 | Event dispatch bus and middleware _(promote too)_ |
| `gell-registry` | 0.3.0 | 0.3.0 | Registry of named definitions, such as a store's named queries and operations |
| `gell-metadata` | unpublished | 0.0.1 | Metadata snapshots and registries for types, events, rules and jobs |
| `gell-namespace` | 0.1.0 | 0.1.0 | ECOSYSTEM, APPLICATION and TENANT sessions, and the middleware that scopes types to them _(promote too)_ |
| `gell-runtime` | 0.7.0 | 0.7.0 | Node.js runtimes for gell _(promote too)_ |
| `gell-test` | unpublished | 0.0.1 | Testing support and scenarios _(promote too)_ |
| `gell-discover` | unpublished | — | Type discovery for Node.js and webpack builds _(promote)_ |
| `gell-stereotype` | unpublished | — | Reusable domain stereotypes with their dispatch and middleware _(promote)_ |
| `gell-event` | 0.0.3 | 0.0.3 | Event-based systems; **deprecated** in favor of `gell-session` |
| `gell-node` | unpublished | — | Node.js integration tests only |

## Feature

Reusable application capabilities built on the core.

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-actor` | unpublished | 0.0.1 | Anything that acts on a system, mainly users, kept apart from identity management (brainstorm stage) |
| `gell-calendar` | 0.0.1 | 0.0.1 | Date ranges and time periods _(promote too)_ |
| `gell-schedule` | 0.3.2 | 0.3.2 | Time-based scheduling _(promote too)_ |
| `gell-job` | 0.4.0 | 0.4.0 | Long-running processes (jobs) _(promote too)_ |
| `gell-workflow` | unpublished | — | Workflows, stored in DynamoDB _(promote)_ |
| `gell-search` | 0.0.1 | 0.0.1 | Application search: schema, indexer, engine and reindexing _(promote too)_ |
| `gell-metrics` | unpublished | 0.0.1 | Operational metrics _(promote too)_ |
| `gell-visibility` | 0.0.2 | 0.0.2 | Visibility into system performance |
| `gell-messaging` | 1.2.3 | 1.2.3 | In-application messages between users |
| `gell-mail` | unpublished | — | Outbox for email sent by events: queued in the event's transaction, sent after commit _(promote)_ |
| `gell-document` | unpublished | — | Documents; the promote version handles e-signature (SignWell) templates, requests and signed PDFs _(promote too)_ |
| `gell-org` | 0.7.0 | 0.7.0 | Organization hierarchies |
| `gell-conference` | unpublished | 0.0.1 | Multi-participant sessions: a set of related sessions forming one logical session |
| `gell-notate` | unpublished | 0.0.1 | Notation for gell sessions |
| `gell-ecosystem` | 0.11.0 | 0.11.0 | Managing gell-based ecosystems |
| `gell-ecosystem-server` | 0.4.0 | 0.4.0 | HTTP interface for managing ecosystems |
| `gell-community` | unpublished | — | Communities, channels and a marketplace (no package.json) |
| `gell-evolve` | unpublished | — | Evolving systems through an HTTP API (no package.json) |

## Web

Browser applications, HTTP and the protocols around them.

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-web` | 0.6.0 | 0.6.0 | Browser applications: identity, members, users, stores and the handler bus _(promote too)_ |
| `gell-auth` | unpublished | — | Authentication and authorization built on `next-auth` _(promote)_ |
| `gell-identity` | unpublished | 0.0.1 | Identities |
| `gell-http` | 0.8.0 | 0.8.0 | HTTP-based systems |
| `gell-cookie` | 0.4.0 | 0.4.0 | Cookies |
| `gell-jwt` | unpublished | 0.0.1 | JSON Web Tokens |
| `gell-ws` | 0.4.0 | 0.4.0 | WebSocket back ends |
| `gell-graphql` | 0.1.0 | 0.1.0 | GraphQL |

## Integration

Adapters for external services, platforms and file formats.

### AWS

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-aws` | 2.0.0 | 2.0.0 | AWS infrastructure: API Gateway, CloudWatch, Cognito, ECS, Lambda, Route 53 |
| `gell-aws-api` | unpublished | 0.0.1 | APIs built with AWS services |
| `gell-aws-dynamodb` | 1.0.1 | 1.0.1 | DynamoDB _(promote too)_ |
| `gell-aws-lambda` | 0.4.0 | 0.4.0 | AWS Lambda |
| `gell-aws-s3` | unpublished | 0.0.1 | S3 _(promote too)_ |
| `gell-aws-ses` | 0.2.1 | 0.2.1 | Simple Email Service |
| `gell-aws-sns` | 0.2.0 | 0.2.0 | SNS |
| `gell-aws-sqs` | 0.3.0 | 0.3.0 | SQS |
| `gell-function` | unpublished | — | Lambda functions (no package.json) |
| `gell-chime` | unpublished | — | Amazon Chime _(promote)_ |

### Google

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-google` | unpublished | 0.0.1 | Google APIs |
| `gell-google-calendar` | 0.1.0 | 0.1.0 | Google Calendar |
| `gell-google-maps` | 0.1.0 | 0.1.0 | Google Maps Platform |

### Other

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-openai` | unpublished | 0.0.1 | OpenAI platform |
| `gell-stripe` | 0.1.0 | 0.1.0 | Stripe payments |
| `gell-quickbooks` | unpublished | 0.0.1 | QuickBooks Online |
| `gell-sendgrid` | 1.0.1 | 1.0.1 | Twilio SendGrid |
| `gell-livechat` | 0.1.0 | 0.1.0 | LiveChat |
| `gell-lessonspace` | 0.0.1 | 0.0.1 | LessonSpace |
| `gell-bitbucket` | unpublished | 0.0.1 | Bitbucket |
| `gell-netlify` | unpublished | 1.0.0 | Netlify |
| `gell-docker` | 2.4.0 | 2.4.0 | Docker containers, images, networks and volumes |
| `gell-knex` | 0.0.2 | 0.0.2 | SQL databases through knex |
| `gell-fs` | 0.3.1 | 0.3.1 | The local filesystem |
| `gell-xlsx` | 0.0.1 | 0.0.1 | Excel documents |

## Game

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-game` | 3.5.0 | 3.5.0 | Game sequences: games, players, sessions and tables |

## Other

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell-promote` | unpublished | 0.0.1 | New or experimental features and bug fixes, ahead of promotion into their home packages |
| `gell-monorepo` | unpublished | — | Workspace for cross-package features and integration testing (not a library) |

## Legacy

| Package | npm | Local | Summary |
| --- | --- | --- | --- |
| `gell` | 1.18.0 | 1.18.0 | Minimal orchestration framework; the original package most others still depend on _(promote too)_ |
| `gell-legacy` | unpublished | 0.0.1 | Retired code, kept for projects that still depend on it |
