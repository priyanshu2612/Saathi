// The recharge-offer popup shows once per sign-in. Kept in sessionStorage and
// cleared on login, so every fresh login can see it again (while the offer is live).

const KEY = "sukoon-offer-popup-seen";

export function offerPopupSeen(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === "1";
  } catch {
    return true;
  }
}

export function markOfferPopupSeen() {
  try {
    window.sessionStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
}

export function resetOfferPopup() {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
