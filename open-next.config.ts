// The repo has several lockfiles; build with npm so the Amplify adapter does
// not pick bun.
export default {
  default: {},
  buildCommand: "npm run build",
};
