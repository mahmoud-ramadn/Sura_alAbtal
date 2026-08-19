"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("hasVisited")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoading(false);
      return;
    }

    const finish = () => {
      setLoading(false);
      sessionStorage.setItem("hasVisited", "true");
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish);
    }

    const timeout = setTimeout(finish, 3000);

    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(timeout);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <Image
        src="/logoone.png"
        alt="جاري التحميل"
        width={200}
        height={200}
        className="animate-pulse"
        priority
      />
    </div>
  );
}
