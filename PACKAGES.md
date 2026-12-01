# gell Packages

## Core

The framework itself and the building blocks that most other packages depend on.

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-state`](packages/gell-state.md) | 1.0.0 | 1.0.0 | ESM | No | Object state management (snapshots, partial snapshots, attributes) |
| [`gell-future`](packages/gell-future.md) | 1.0.0 | 1.0.0 | ESM | No | "Future" features incubated ahead of inclusion elsewhere |
| [`gell-streamz`](packages/gell-streamz.md) | 0.2.0 | 0.2.0 | ESM | No | Stream processing (in the `gell-stream` directory) |
| [`gell-dependency`](packages/gell-dependency.md) | 1.0.0 | 1.0.0 | ESM | No | Dependency injection |
| [`gell-domain`](packages/gell-domain.md) | 1.1.2 | 1.1.2 | ESM | No | Domain modeling: types, events and rules |
| [`gell-session`](packages/gell-session.md) | 1.12.0 | 1.12.0 | CommonJS | No | Time-based (lifecycle) entities; the successor to `gell-event` |
| [`gell-dispatch`](packages/gell-dispatch.md) | 0.0.1 | 0.0.1 | CommonJS | No | Event dispatch bus and middleware _(promote too)_ |
| [`gell-registry`](packages/gell-registry.md) | 0.3.0 | 0.3.0 | CommonJS | No | Registry of named definitions, such as a store's named queries and operations |
| [`gell-metadata`](packages/gell-metadata.md) | unpublished | 0.0.1 | CommonJS | No | Metadata snapshots and registries for types, events, rules and jobs |
| [`gell-namespace`](packages/gell-namespace.md) | 0.1.0 | 0.1.0 | CommonJS | No | ECOSYSTEM, APPLICATION and TENANT sessions, and the middleware that scopes types to them _(promote too)_ |
| [`gell-runtime`](packages/gell-runtime.md) | 0.7.0 | 0.7.0 | CommonJS | ^1.18.0 | Node.js runtimes for gell _(promote too)_ |
| [`gell-test`](packages/gell-test.md) | unpublished | 0.0.1 | CommonJS | ^1.13.0 | Testing support and scenarios _(promote too)_ |
| [`gell-discover`](packages/gell-discover.md) | unpublished | — | CommonJS | — | Type discovery for Node.js and webpack builds _(promote)_ |
| [`gell-stereotype`](packages/gell-stereotype.md) | unpublished | — | CommonJS | — | Reusable domain stereotypes with their dispatch and middleware _(promote)_ |
| [`gell-event`](packages/gell-event.md) | 0.0.3 | 0.0.3 | CommonJS | ^1.16.0 | Event-based systems; **deprecated** in favor of `gell-session` |
| [`gell-node`](packages/gell-node.md) | unpublished | — | CommonJS | — | Node.js integration tests only |

## Feature

Reusable application capabilities built on the core.

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-actor`](packages/gell-actor.md) | unpublished | 0.0.1 | — | No | Anything that acts on a system, mainly users, kept apart from identity management (brainstorm stage) |
| [`gell-calendar`](packages/gell-calendar.md) | 0.0.1 | 0.0.1 | CommonJS | ^1.18.0 | Date ranges and time periods _(promote too)_ |
| [`gell-schedule`](packages/gell-schedule.md) | 0.3.2 | 0.3.2 | CommonJS | ^1.18.0 | Time-based scheduling _(promote too)_ |
| [`gell-job`](packages/gell-job.md) | 0.4.0 | 0.4.0 | CommonJS | ^1.18.0 | Long-running processes (jobs) _(promote too)_ |
| [`gell-workflow`](packages/gell-workflow.md) | unpublished | — | CommonJS | — | Workflows, stored in DynamoDB _(promote)_ |
| [`gell-search`](packages/gell-search.md) | 0.0.1 | 0.0.1 | CommonJS | ^1.18.0 | Application search: schema, indexer, engine and reindexing _(promote too)_ |
| [`gell-metrics`](packages/gell-metrics.md) | unpublished | 0.0.1 | CommonJS | ^1.13.1 | Operational metrics _(promote too)_ |
| [`gell-visibility`](packages/gell-visibility.md) | 0.0.2 | 0.0.2 | CommonJS | ^1.18.0 | Visibility into system performance |
| [`gell-messaging`](packages/gell-messaging.md) | 1.2.3 | 1.2.3 | CommonJS | ^1.15.0 | In-application messages between users |
| [`gell-mail`](packages/gell-mail.md) | unpublished | — | CommonJS | — | Outbox for email sent by events: queued in the event's transaction, sent after commit _(promote)_ |
| [`gell-document`](packages/gell-document.md) | unpublished | — | CommonJS | No | Documents; the promote version handles e-signature (SignWell) templates, requests and signed PDFs _(promote too)_ |
| [`gell-org`](packages/gell-org.md) | 0.7.0 | 0.7.0 | CommonJS | ^1.18.0 | Organization hierarchies |
| [`gell-conference`](packages/gell-conference.md) | unpublished | 0.0.1 | CommonJS | ^1.18.0 | Multi-participant sessions: a set of related sessions forming one logical session |
| [`gell-notate`](packages/gell-notate.md) | unpublished | 0.0.1 | — | ^1.18.0 | Notation for gell sessions |
| [`gell-ecosystem`](packages/gell-ecosystem.md) | 0.11.0 | 0.11.0 | CommonJS | ^1.18.0 | Managing gell-based ecosystems |
| [`gell-ecosystem-server`](packages/gell-ecosystem-server.md) | 0.4.0 | 0.4.0 | CommonJS | ^1.10.2 | HTTP interface for managing ecosystems |
| [`gell-community`](packages/gell-community.md) | unpublished | — | — | — | Communities, channels and a marketplace (no package.json) |
| [`gell-evolve`](packages/gell-evolve.md) | unpublished | — | CommonJS | — | Evolving systems through an HTTP API (no package.json) |

## Web

Browser applications, HTTP and the protocols around them.

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-web`](packages/gell-web.md) | 0.6.0 | 0.6.0 | CommonJS | ^1.18.0 | Browser applications: identity, members, users, stores and the handler bus _(promote too)_ |
| [`gell-auth`](packages/gell-auth.md) | unpublished | — | Mixed | — | Authentication and authorization built on `next-auth` _(promote)_ |
| [`gell-identity`](packages/gell-identity.md) | unpublished | 0.0.1 | CommonJS | No | Identities |
| [`gell-http`](packages/gell-http.md) | 0.8.0 | 0.8.0 | CommonJS | ^1.18.0 | HTTP-based systems |
| [`gell-cookie`](packages/gell-cookie.md) | 0.4.0 | 0.4.0 | CommonJS | ^1.18.0 | Cookies |
| [`gell-jwt`](packages/gell-jwt.md) | unpublished | 0.0.1 | — | ^1.14.0 | JSON Web Tokens |
| [`gell-ws`](packages/gell-ws.md) | 0.4.0 | 0.4.0 | CommonJS | ^1.18.0 | WebSocket back ends |
| [`gell-graphql`](packages/gell-graphql.md) | 0.1.0 | 0.1.0 | CommonJS | ^1.10.2 | GraphQL |

## Integration

Adapters for external services, platforms and file formats.

### AWS

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-aws`](packages/gell-aws.md) | 2.0.0 | 2.0.0 | CommonJS | ^1.6.1 | AWS infrastructure: API Gateway, CloudWatch, Cognito, ECS, Lambda, Route 53 |
| [`gell-aws-api`](packages/gell-aws-api.md) | unpublished | 0.0.1 | — | ^1.9.0 | APIs built with AWS services |
| [`gell-aws-dynamodb`](packages/gell-aws-dynamodb.md) | 1.0.1 | 1.0.1 | CommonJS | No | DynamoDB _(promote too)_ |
| [`gell-aws-lambda`](packages/gell-aws-lambda.md) | 0.4.0 | 0.4.0 | CommonJS | ^1.18.0 | AWS Lambda |
| [`gell-aws-s3`](packages/gell-aws-s3.md) | unpublished | 0.0.1 | — | ^1.18.0 | S3 _(promote too)_ |
| [`gell-aws-ses`](packages/gell-aws-ses.md) | 0.2.1 | 0.2.1 | CommonJS | ^1.10.2 | Simple Email Service |
| [`gell-aws-sns`](packages/gell-aws-sns.md) | 0.2.0 | 0.2.0 | CommonJS | ^1.10.2 | SNS |
| [`gell-aws-sqs`](packages/gell-aws-sqs.md) | 0.3.0 | 0.3.0 | CommonJS | ^1.14.0 | SQS |
| [`gell-function`](packages/gell-function.md) | unpublished | — | — | — | Lambda functions (no package.json) |
| [`gell-chime`](packages/gell-chime.md) | unpublished | — | CommonJS | — | Amazon Chime _(promote)_ |

### Google

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-google`](packages/gell-google.md) | unpublished | 0.0.1 | CommonJS | ^1.13.1 | Google APIs |
| [`gell-google-calendar`](packages/gell-google-calendar.md) | 0.1.0 | 0.1.0 | CommonJS | ^1.10.2 | Google Calendar |
| [`gell-google-maps`](packages/gell-google-maps.md) | 0.1.0 | 0.1.0 | CommonJS | ^1.10.2 | Google Maps Platform |

### Other

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-openai`](packages/gell-openai.md) | unpublished | 0.0.1 | CommonJS | ^1.18.0 | OpenAI platform |
| [`gell-stripe`](packages/gell-stripe.md) | 0.1.0 | 0.1.0 | CommonJS | ^1.10.2 | Stripe payments |
| [`gell-quickbooks`](packages/gell-quickbooks.md) | unpublished | 0.0.1 | CommonJS | ^1.10.2 | QuickBooks Online |
| [`gell-sendgrid`](packages/gell-sendgrid.md) | 1.0.1 | 1.0.1 | CommonJS | ^1.18.0 | Twilio SendGrid |
| [`gell-livechat`](packages/gell-livechat.md) | 0.1.0 | 0.1.0 | CommonJS | ^1.11.0 | LiveChat |
| [`gell-lessonspace`](packages/gell-lessonspace.md) | 0.0.1 | 0.0.1 | CommonJS | ^1.10.2 | LessonSpace |
| [`gell-bitbucket`](packages/gell-bitbucket.md) | unpublished | 0.0.1 | CommonJS | ^1.10.2 | Bitbucket |
| [`gell-netlify`](packages/gell-netlify.md) | unpublished | 1.0.0 | CommonJS | No | Netlify |
| [`gell-docker`](packages/gell-docker.md) | 2.4.0 | 2.4.0 | CommonJS | ^1.9.0 | Docker containers, images, networks and volumes |
| [`gell-knex`](packages/gell-knex.md) | 0.0.2 | 0.0.2 | CommonJS | ^1.17.0 | SQL databases through knex |
| [`gell-fs`](packages/gell-fs.md) | 0.3.1 | 0.3.1 | CommonJS | ^1.18.0 | The local filesystem |
| [`gell-xlsx`](packages/gell-xlsx.md) | 0.0.1 | 0.0.1 | — | ^1.18.0 | Excel documents |

## Game

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-game`](packages/gell-game.md) | 3.5.0 | 3.5.0 | CommonJS | ^1.6.1 | Game sequences: games, players, sessions and tables |

## Other

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell-promote`](packages/gell-promote.md) | unpublished | 0.0.1 | Mixed | ^1.18.0 | New or experimental features and bug fixes, ahead of promotion into their home packages |
| [`gell-monorepo`](packages/gell-monorepo.md) | unpublished | — | — | ^1.13.1 | Workspace for cross-package features and integration testing (not a library) |

## Legacy

| Package | npm | Local | Module | gell | Summary |
| --- | --- | --- | --- | --- | --- |
| [`gell`](packages/gell.md) | 1.18.0 | 1.18.0 | CommonJS | — | Minimal orchestration framework; the original package most others still depend on _(promote too)_ |
| [`gell-legacy`](packages/gell-legacy.md) | unpublished | 0.0.1 | CommonJS | No | Retired code, kept for projects that still depend on it |
