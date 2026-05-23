import base44 from "./base44Client";

export async function invokeFunction(name, payload = {}) {
  try {
    return await base44.functions.invoke(name, payload);
  } catch (error) {
    console.error(error);
    return null;
  }
}
