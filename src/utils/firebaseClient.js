import { initializeApp } from "firebase/app";
import { getFunctions, httpsCallable } from "firebase/functions";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const functions = getFunctions(app);

export async function startCheckout(priceId, email) {
  const createCheckoutSession = httpsCallable(functions, "createCheckoutSession");
  const { data } = await createCheckoutSession({
    priceId,
    email,
    origin: window.location.origin,
  });
  window.location.href = data.url; // Redirect user to Stripe Checkout
}

export async function openCustomerPortal(email) {
  const portalSession = httpsCallable(functions, "createPortalSession");
  const { data } = await portalSession({ email, origin: window.location.origin });
  window.location.href = data.url;
}
