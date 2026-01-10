const BASE_URL = import.meta.env.VITE_BASE_BACKEND_URL;

async function handleEmailSignUp({
  email,
  password,
  onSuccess,
  onClose,
  setLoading,
  setError,
}) {
  setLoading(true);
  setError(null);

  try {
    const res = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        email,
        password,
        name: email.split("@")[0],
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "SignUp Failed");
    }

    onSuccess?.(data.user.id); //notify parent and pass that info to landing page
    onClose();
  } catch (err) {
    setError("Signup failed");
    console.error("FULL PG ERROR OBJECT ↓↓↓");
    console.error({ err });
    console.error({ "PG CODE": err?.code });
    console.error({ "PG DETAIL": err?.detail });
    return res.status(500).json({
      message: "Signup failed",
      code: err?.code,
      detail: err?.detail,
    });
  } finally {
    setLoading(false);
  }
}

export default handleEmailSignUp;
