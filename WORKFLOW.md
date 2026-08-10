# Workflow Comparison: Vague vs. Spec-Driven AI

## 1. Concrete Code Diffs
- **Validation:** `feature/vague-ai` relied on basic HTML inline attributes (`required`), while `feature/spec-ai` implemented Zod schema validation with typed error messages.
- **Accessibility:** `feature/vague-ai` missed `aria-invalid` states and associated error labels; `feature/spec-ai` linked error messages via `aria-describedby`.

## 2. AI Mistakes Caught
- During Round 1, Antigravity generated an uncontrolled input that failed to reset on form submission.
- In Round 2, the initial test suite missed mocking the submission handler; during the verification loop, Antigravity flagged the failing test and added `jest.fn()`.

## 3. Review Effort & Time
- **Round 1:** Prompting took 10 seconds, but review and manual fixing would require ~25 minutes of cleanup.
- **Round 2:** Drafting the spec and plan took 3 minutes; execution and automated test passing took 2 minutes. Total end-to-end time was faster and produced production-ready code.