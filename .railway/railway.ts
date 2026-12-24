import { defineRailway, preserve, project, service } from "railway/iac";

export default defineRailway(() => {
  const svc = service("ah-t2036-svc", {
    env: { "AH_T2067_CFG": "ah-t2067-NEW-82d9c64c645d" },
  });

  return project("ah-e-test-project", {
    resources: [svc],
  });
});
