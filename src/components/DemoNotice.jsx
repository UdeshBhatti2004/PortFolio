import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";

const HIDE_AFTER = new Date("2027-01-01T12:00:00+05:30");

export default function DemoNotice() {
  const [open, setOpen] = useState(() => new Date() < HIDE_AFTER);

  return (
    <AnimatePresence>
      {open && (
        <Motion.div
          className="demo-notice fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <style>{`
            .demo-notice, .demo-notice * { cursor: auto !important; }
            .demo-notice button, .demo-notice a { cursor: pointer !important; }
          `}</style>

          <Motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="notice-title"
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#080808] p-6 text-center text-white"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            <h2 id="notice-title" className="text-4xl tracking-wide font-['Bebas_Neue']">
              Quick Heads Up
            </h2>
            <p className="mt-3 text-white/70">
              Live demos are temporarily offline due to hosting limits and should
              be back on 1 January. Sorry for the inconvenience.
            </p>
            <p className="mt-3 text-white/70">
              You can still explore my portfolio and view the code. Only the live
              demos are unavailable.
            </p>
            <p className="mt-3 text-white/70">
              Questions?{" "}
              <a className="text-white underline" href="mailto:udesh.bhatti123@gmail.com">
                udesh.bhatti123@gmail.com
              </a>
            </p>
            <button
              autoFocus
              onClick={() => setOpen(false)}
              className="mt-6 w-full rounded-full bg-white py-3 font-semibold text-black"
            >
              Got it
            </button>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}