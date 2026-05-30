const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export async function submitToWeb3Forms(formData) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    throw new Error("Web3Forms access key is not configured.");
  }

  const response = await fetch(WEB3FORMS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      botcheck: "",
      from_name: "AMR Legacy Website",
      ...formData,
    }),
  });

  const result = await response.json();
  const message =
    result.message ?? result.body?.message ?? "Unable to send message.";

  if (response.ok && result.success) {
    return { success: true, message };
  }

  return { success: false, message };
}
