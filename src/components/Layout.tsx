import { ReactNode } from "react";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        <div className="container">
          SOP Music Movement Therapy &copy; {new Date().getFullYear()} — Panduan Klinis Perawat
        </div>
      </footer>
    </div>
  );
};

export default Layout;
