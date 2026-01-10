const BASE_URL = import.meta.env.VITE_BASE_BACKEND_URL;

async function handleEmailSignIn({
  email,
  password,
  onSuccess,
  onClose,
  setLoading,
  setError,
}) {
  setLoading(true);
  setError(null);

  console.log({
    email,
    password,
    onSuccess,
    onClose,
    setLoading,
    setError,
  });
  try {
    const res = await fetch(`${BASE_URL}/auth/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // 🔥 REQUIRED
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Sign in failed");
    }

    // user is logged in 🎉
    console.log("SIGNED IN USER:", data.user);
    onSuccess?.(data.user.id); //notify parent and pass that info to landing page
    onClose();
  } catch (err) {
    console.log({ err });
    setError(err.message);
  } finally {
    setLoading(false);
  }
}

export default handleEmailSignIn;
