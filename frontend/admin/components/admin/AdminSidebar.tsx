
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Images,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Gallery",
    href: "/gallery",
    icon: Images,
  },
  {
    name: "Messages",
    href: "/messages",
    icon: Mail,
  },
];

export default function AdminSidebar({
  email,
}: {
  email?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 lg:hidden">
        <div>
          <h1 className="text-lg font-bold">
            <span className="text-red-700">ANNA</span>{" "}
            <span className="text-blue-800">FOUNDATIONS</span>
          </h1>
          <p className="text-xs text-gray-500">Administration Portal</p>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg border border-gray-200 p-2"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      {mobileMenuOpen && (
        <button
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col overflow-y-auto border-r border-gray-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-gray-100 px-7 py-7">
          <Image
            src="/images/Logo1.png"
            alt="ANNA FOUNDATIONS"
            width={100}
            height={100}
            priority
            className="h-auto w-28 object-contain"
          />
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
            Administration Portal
          </p>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#245442] text-white shadow-sm"
                      : "text-gray-600 hover:bg-[#F4F5F0] hover:text-[#245442]"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-gray-100 p-5">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#F8F7F3] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#245442] text-sm font-semibold text-white">
              {email?.charAt(0).toUpperCase() || "A"}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800">
                Administrator
              </p>
              <p className="truncate text-xs text-gray-500">
                {email || "Admin"}
              </p>
            </div>
          </div>
                      <a
            href="https://annafoundations.org"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#245442] transition hover:bg-[#F4F5F0]"
          >
            <ExternalLink size={18} />
            View Website
          </a>
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-700 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
