"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef  = useRef(null);
  const followerRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch

    const cursor   = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    let rafId;

    const onMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
    };

    const animate = () => {
      followerPos.current.x += (posRef.current.x - followerPos.current.x) * 0.1;
      followerPos.current.y += (posRef.current.y - followerPos.current.y) * 0.1;
      follower.style.transform = `translate(${followerPos.current.x - 18}px, ${followerPos.current.y - 18}px)`;
      rafId = requestAnimationFrame(animate);
    };

    const onEnterLink = () => {
      cursor.style.transform += " scale(2)";
      follower.style.width = "48px";
      follower.style.height = "48px";
      follower.style.borderColor = "rgba(196,136,58,0.6)";
    };
    const onLeaveLink = () => {
      follower.style.width = "36px";
      follower.style.height = "36px";
      follower.style.borderColor = "rgba(196,136,58,0.25)";
    };

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button").forEach(el => {
      el.addEventListener("mouseenter", onEnterLink);
      el.addEventListener("mouseleave", onLeaveLink);
    });
    rafId = requestAnimationFrame(animate);

    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      {/* Ink dot — main cursor */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none"
        style={{ willChange: "transform" }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-honey" style={{ boxShadow: "0 0 8px rgba(196,136,58,0.6)" }} />
      </div>

      {/* Follower ring */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none"
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "1px solid rgba(196,136,58,0.25)",
          transition: "width 0.3s ease, height 0.3s ease, border-color 0.3s ease",
          willChange: "transform",
        }}
      />
    </>
  );
}
