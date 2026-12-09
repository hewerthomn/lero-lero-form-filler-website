# Privacy Policy — Lero Lero – Form Filler

Last updated: December 7, 2026

This policy applies to **Lero Lero – Form Filler**, version 2.2.0 and later. All features are available without an account or payment.

## Summary

Lero Lero is local-first for form filling. Form contents, generated values, profiles, templates, fixed values and page-inspection snapshots are not sent to the developer.

The extension also supports optional **BYOK (Bring Your Own Key)** AI providers. Provider credentials are stored in the extension's private local storage and are not sent to the developer. Remote AI requests go directly from the extension to the provider selected and enabled by the user. Lero Lero does not automatically upload forms to AI; an AI request occurs only after the user configures a provider and invokes an AI feature.

## Data the extension handles

### Website and form metadata

After the user invokes the extension on a page, it can read metadata necessary to detect and fill form controls, including field type, label, `name`, `id`, placeholder, autocomplete metadata, accessibility labels, selectors, validation constraints, select options, and radio/checkbox values.

The visual Profile Editor intentionally does **not** capture the current text value of text inputs or textareas in its inspection snapshot. Some non-text form metadata, such as available select/radio values, can be included because it is required to configure and preview filling rules.

This metadata stays local unless included in an explicitly invoked AI request.

### Current page URL

After the user invokes the extension, it uses the current page URL locally to resolve which saved profile applies to that page and to create URL matching rules. It does not request Chrome history access, maintain a browsing-history database, or send page URLs to the developer.

### Settings, profiles, templates, and fixed values

The extension stores user settings and profiles in `chrome.storage.local`. Profiles may contain URL matching rules, CSS selectors, generator choices, templates, dependencies and fixed values entered by the user.

A user can choose to place personal information in a fixed value or template. If they do, that value remains local to their Chrome extension storage unless the user explicitly includes that information in an AI request or submits the filled form to the website they are using.

### BYOK AI credentials and provider configuration

The extension can connect to:

- Ollama running locally on `127.0.0.1:11434` or `localhost:11434`;
- Google Gemini;
- a user-selected HTTPS API that implements the supported OpenAI-compatible `/models` and `/chat/completions` contract.

Remote-provider API keys are stored separately from profiles/settings in extension-origin IndexedDB. The `SecretRepository` encrypts secret values locally with AES-256-GCM using a non-extractable Web Crypto key generated for the extension origin. Secrets are not included in profile/configuration exports, provider descriptors exposed to webpage scripts, or logs.

Non-secret provider settings such as model selection, enabled state, and a configured OpenAI-compatible base URL can be stored locally in `chrome.storage.local`.

### AI request content

Lero Lero does not send form data to an AI provider merely because a provider is configured. When the user explicitly invokes an AI-assisted action, the extension may send the prompt and the minimum field/form context required for that requested action directly to the selected provider. For Guided Fill, this bounded metadata can include the field label, semantic/control type, text locale/style, validation constraints, and format guidance derived from an HTML `pattern` or placeholder. Structured placeholders are reduced to a format mask where possible; natural-language placeholder guidance is treated as bounded untrusted metadata.

For **Gemini** and **OpenAI-compatible remote providers**, that content leaves the browser and is processed by the provider under the provider's own terms and privacy policy. The developer does not operate a proxy and does not receive the provider prompt, response or API key.

For **Ollama**, requests are sent only to the explicitly enabled local loopback endpoint. Lero Lero has no internet fallback when Ollama is selected.

### Temporary editor and Guided Fill state

The visual field picker/Profile Editor may keep a temporary page-inspection snapshot in `chrome.storage.session`, including field metadata and source tab/window identifiers needed to return to or highlight the selected field. Guided Fill keeps current form values only in transient page/runtime state needed to perform the active fill interaction. These values are not persistently captured by default.

### Generated values

Generated names, addresses, identifiers, text, dates, emails and other fictitious values are created locally unless the user explicitly chooses an AI-backed generation action. Values inserted into a webpage are not sent to the developer and are not persisted by the extension merely because they were generated or filled.

## How data is used

Website/form data is used only to provide the extension's disclosed form-filling features: detecting fields, generating suitable fictitious values, applying user-configured rules/templates, resolving local profiles, previewing/highlighting rules, Guided Fill and optional user-invoked AI assistance.

BYOK provider credentials are used only to authenticate direct requests to the provider selected by the user. AI request content is used only to fulfill the specific AI action the user invokes.

Lero Lero does not use handled data for advertising, profiling, creditworthiness, unrelated marketing or behavioral analytics.

## Data sharing and transfers

Lero Lero does not sell, rent or transfer handled data to advertisers or data brokers.

When the user explicitly invokes a remote AI action, request content is sent directly to the selected third-party AI provider for **app functionality**. Provider API keys are sent only to their corresponding configured provider and are never sent to the developer.

## Retention and deletion

On updating from older versions, the extension removes only its obsolete local license and installation records. Existing settings, profiles and provider credentials are preserved. Any historical server account/payment records are subject to separate retention and deletion obligations; contact support about those records.

- Settings and profiles remain in local extension storage until the user changes/removes them, clears extension data, or uninstalls the extension.
- Temporary editor/session data is stored in browser-session/runtime state and can be cleared by closing the relevant flow/session.
- Provider API keys remain in the extension's encrypted local secret store until the user removes the key, clears extension data, or uninstalls the extension.
- Generated values are not retained merely because they were inserted into a webpage.
- Exported configuration JSON files are created only when the user explicitly requests an export. AI provider credentials are excluded from configuration exports.

Third-party AI providers may retain or process request data according to their own service settings, terms and privacy policies. Users should review the provider they choose, particularly before sending sensitive information.

## Permissions

The extension requests:

- `storage` — local settings, profiles, provider configuration;
- `contextMenus` — the explicit fill-selected-field context-menu action;
- `activeTab` — temporary access to the current tab after explicit user invocation rather than persistent site access;
- `scripting` — injection of packaged form-filling scripts into the temporarily authorized tab.

There are no mandatory host permissions.

AI network access is optional and requested only when the user enables a provider:

- Ollama loopback origins are declared in `optional_host_permissions` and Chrome prompts only for the chosen local origin;
- Gemini uses the reviewed `https://generativelanguage.googleapis.com/*` optional host permission;
- the generic OpenAI-compatible feature declares an optional HTTPS host pattern so a user can choose a compatible provider, but at runtime the extension requests only the **exact selected origin** (for example `https://api.example.com/*`) after an explicit enable action.

Optional AI host access is not used to obtain persistent browsing access to websites. Normal page/form access continues to use `activeTab` after a user gesture.

The extension does not request the `history`, `cookies`, `downloads`, `identity`, or broad `tabs` permissions for these flows.

## Security and remote code

The extension uses Manifest V3, does not use remotely hosted executable code, and does not use `eval` or `new Function`. Scripts injected through `chrome.scripting` are packaged inside the extension. AI responses are treated as data, not executable code.

Provider secrets stay in trusted extension contexts. AI provider modules and credentials are not injected into webpage execution contexts.

## Chrome Web Store Limited Use

Lero Lero – Form Filler uses data obtained through Chrome extension capabilities only to provide or improve its disclosed single purpose and user-facing form-filling, and explicitly invoked AI-assisted form-filling features. Its use of information complies with the **Chrome Web Store User Data Policy, including the Limited Use requirements**.

## Contact

For questions about this policy, use the support/contact channel published on the Lero Lero – Form Filler Chrome Web Store listing.
