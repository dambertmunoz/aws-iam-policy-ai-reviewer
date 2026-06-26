import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-iam-policy-ai-reviewer';
export const AWS_SERVICE_FOCUS = 'AWS IAM';
export const DOMAIN = 'iam-least-privilege';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'least-privilege', weight: 40, requiredTags: ["least-privilege","scoped"] },
  { name: 'deny-dangerous-actions', weight: 25, requiredTags: ["deny","admin"] },
  { name: 'resource-scoping', weight: 25, requiredTags: ["resource","scoped"] },
  { name: 'change-approval', weight: 10, requiredTags: ["approval"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
