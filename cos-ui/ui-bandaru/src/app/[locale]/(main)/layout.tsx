import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { isValidLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionaries";

import { SidebarProvider } from "./../../context/SidebarContext";

import TopBar from "@/lib/components/layout/TopBar";
import Sidebar from "@/lib/components/layout/SideBar";
import Footer from "@/lib/components/layout/Footer";

// import { AuthProvider } from "@/components/AuthProvider";
import { AuthProvider } from "./../../components/AuthProvider";
// import { UserRole } from "@/utils/permissions";
import { UserRole } from "./../../../lib/utils/permissions";

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function MainLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = await getDictionary(locale);
  // Read the header injected by your proxy file
  const headerList = await headers();
  const roleFromHeader =
    (headerList.get("x-user-role") as UserRole) || "viewer";

  return (
    <AuthProvider initialRole={roleFromHeader}>
      <SidebarProvider>
        <div className="app-shell">
          <TopBar locale={locale} dictionary={dictionary} />
          <div className="app-body">
            <Sidebar locale={locale} dictionary={dictionary} />
            <main className="app-content">{children}</main>
          </div>
          <Footer dictionary={dictionary} />
        </div>
      </SidebarProvider>
    </AuthProvider>
  );
}
