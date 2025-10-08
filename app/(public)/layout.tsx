import { Footer, Navbar } from "@/components/index";
import React from "react";

function layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="mt-[10dvh]">{children}</div>
      <Footer />
    </>
  );
}

export default layout;
