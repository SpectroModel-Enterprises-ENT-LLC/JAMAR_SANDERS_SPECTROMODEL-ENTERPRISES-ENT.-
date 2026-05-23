import base44 from "./base44Client";

export async function getIntegrations() {
  return {
    spotify: true,
    youtube: true,
    analytics: true
  };
}

export default {
  getIntegrations,
  base44
};
