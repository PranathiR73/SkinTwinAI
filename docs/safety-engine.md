# Deterministic Safety Engine Specification

The **Safety Engine** (`backend/app/safety/`) is an independent, deterministic validation layer that inspects all AI outputs before they reach the user. The LLM can never bypass this layer.

```text
LLM Suggestion / Routine
            ↓
      Safety Engine
            ↓
┌───────────────────────────────────────┐
│ SAFETY-001: Sensitivity Conflict      │
│ SAFETY-002: Missing Profile Info      │
│ SAFETY-003: Medical Claim Intercept   │
│ SAFETY-004: Image Quality Safeguard   │
│ SAFETY-005: Active Stacking Clashes   │
│ SAFETY-006: Daytime SPF Requirement   │
│ SAFETY-007: Ungrounded Guard          │
│ SAFETY-008: Mandatory Disclaimer      │
└───────────────────────────────────────┘
            ↓
   Validated Output Delivered to Client
```

## Rule Catalog

### `SAFETY-001`: Sensitivity Conflict Detection
Cross-references active ingredients across product formulations against the user's reported allergies and sensitivities.
- **Trigger:** If product contains "Fragrance" and user has fragrance sensitivity.
- **Action:** Severity = `critical`. Flags product and lowers overall safety score.

### `SAFETY-002`: Missing Information Calibration
Inspects profile completeness.
- **Trigger:** Skin type or UV exposure level unrecorded.
- **Action:** Severity = `warning`. Calibrates recommendation confidence to `provisional`.

### `SAFETY-003`: Medical Diagnosis Interceptor
Deterministic regular expression filter searching for disease and diagnostic claims.
- **Forbidden Phrases:** *"You have acne"*, *"You have eczema"*, *"This product will cure you"*, *"You don't need a doctor"*.
- **Replacements:** *"Visible blemishes were observed"*, *"Apparent dryness was detected"*, *"Consider professional dermatological evaluation"*.

### `SAFETY-004`: Image Quality Safeguard
- **Trigger:** Image quality score $< 50/100$.
- **Action:** Prevents conclusive statements; restricts findings to provisional visual cues.

### `SAFETY-005`: Active Ingredient Stacking Guard
- **Trigger:** Concurrent use of Retinoids and strong AHAs/BHAs in the same evening session.
- **Action:** Recommends ingredient cycling across alternate evenings to protect the stratum corneum.

### `SAFETY-006`: Photosensitizing Sunscreen Requirement
- **Trigger:** User routine includes Retinoids, Glycolic Acid, or Salicylic Acid without morning broad-spectrum SPF 30+.
- **Action:** Flags critical alert requiring addition of daily morning sunscreen.
