"use client";

import { qedixUnsafeRedirect } from "./action";

export default function QedixUnsafeRedirectPage() {
  return (
    <button
      type="button"
      onClick={() => {
        void qedixUnsafeRedirect(window.location.href);
      }}
    >
      Qedix redirect benchmark
    </button>
  );
}