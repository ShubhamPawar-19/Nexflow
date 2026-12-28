import { AppHeader } from "@/components/app-header";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <AppHeader />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </>
  );
};

export default Layout;
