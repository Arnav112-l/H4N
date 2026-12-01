# Security Policy

## Supported Versions

We are committed to keeping the ANTIIGRAVITY hackathon website secure. This project currently maintains security updates for the following versions:

| Version | Supported          |
| ------- | ------------------ |
| Latest  | :white_check_mark: |

## Security Scanning

This project employs multiple layers of security scanning:

### 1. Dependency Auditing
- **Tool**: `npm audit`
- **Frequency**: On every pull request and push to main
- **Target**: Zero high/critical vulnerabilities in production dependencies

### 2. Secret Detection
- **Tool**: Gitleaks
- **Frequency**: On every pull request and push to main
- **Purpose**: Prevent accidental credential/key commits

### 3. Code Analysis
- **Tool**: GitHub CodeQL
- **Frequency**: Weekly scheduled scan + on pull requests
- **Coverage**: JavaScript/TypeScript security patterns

## Current Vulnerability Status

As of the latest scan: **0 high/critical vulnerabilities** in production dependencies.

### Development Dependencies
Development dependencies may contain vulnerabilities that do not affect production builds. Any known dev-only vulnerabilities are documented here:

- None currently

## Reporting a Vulnerability

We take security issues seriously. If you discover a security vulnerability, please follow these steps:

1. **DO NOT** open a public issue
2. Email the maintainer at: [security contact needed]
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if available)

### Response Timeline
- Initial response: Within 48 hours
- Status update: Within 7 days
- Resolution target: 30 days (depending on severity)

## Security Best Practices

When contributing to this project:

1. Never commit secrets, API keys, or credentials
2. Keep dependencies up to date
3. Run `npm audit` before submitting PRs
4. Follow secure coding practices
5. Use `.env` files for local secrets (never committed)

## Third-Party Dependencies

We regularly monitor and update our dependencies. Key dependencies are pinned to secure versions:

- React: Latest stable
- Vite: Latest stable with security patches
- Three.js: Latest stable
- All testing libraries: Latest stable

## Contact

For security concerns, contact the maintainer:
- GitHub: [@code-gamerr](https://github.com/code-gamerr)

---

Last updated: November 2026
