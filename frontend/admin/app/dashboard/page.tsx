
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Images,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  ImagePlus,
  MessageSquare,
  Eye,
  Clock,
  ShieldCheck,  ExternalLink,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type DashboardStats = {
  totalPhotos: number;
  publishedPhotos: number;
  totalMessages: number;
  unreadMessages: number;
};

export default function AdminDashboard() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [checking, setChecking] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    totalPhotos: 0,
    publishedPhotos: 0,
    totalMessages: 0,
    unreadMessages: 0,
  });

  useEffect(() => {
    async function loadDashboard() {
      const supabase = createClient();

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data: isAdmin, error: adminError } =
        await supabase.rpc("is_admin");

      if (adminError || !isAdmin) {
        await supabase.auth.signOut();
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? "");

      const [
        { count: totalPhotos },
        { count: publishedPhotos },
        { count: totalMessages },
        { count: unreadMessages },
      ] = await Promise.all([
        supabase
          .from("gallery")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("gallery")
          .select("*", { count: "exact", head: true })
          .eq("is_published", true),

        supabase
          .from("contact_messages")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("contact_messages")
          .select("*", { count: "exact", head: true })
          .eq("is_read", false),
      ]);

      setStats({
        totalPhotos: totalPhotos ?? 0,
        publishedPhotos: publishedPhotos ?? 0,
        totalMessages: totalMessages ?? 0,
        unreadMessages: unreadMessages ?? 0,
      });

      setChecking(false);
    }

    loadDashboard();
  }, [router]);

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  const navigation = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
      active: true,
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
      count: stats.unreadMessages,
    },
  ];

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F3]">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-[#245442]" />
          <p className="mt-4 text-sm text-gray-500">
            Loading administration dashboard...
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F7F3] text-gray-800">

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-gray-200 bg-white px-5 py-4 lg:hidden">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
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

      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="border-b border-gray-100 px-7 py-7">
          <Image
  src="/images/Logo1.png"
  alt="ANNA FOUNDATIONS"
  width={80}
  height={80}
  priority
  className="h-auto w-25 object-contain"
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

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      router.push(item.href);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      item.active
                        ? "bg-[#245442] text-white shadow-sm"
                        : "text-gray-600 hover:bg-[#F4F5F0] hover:text-[#245442]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {item.name}
                    </span>

                    {item.count !== undefined && item.count > 0 && (
                      <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto border-t border-gray-100 p-5">
            <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#F8F7F3] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#245442] text-sm font-semibold text-white">
                {email.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  Administrator
                </p>
                <p className="truncate text-xs text-gray-500">{email}</p>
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

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <button
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          />
        )}

        {/* Main Content */}
        <main className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="hidden items-center justify-between border-b border-gray-200 bg-white px-8 py-5 lg:flex">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                Administration
              </p>
              <h2 className="mt-1 text-lg font-semibold text-gray-800">
                Dashboard Overview
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">
                  Administrator
                </p>
                <p className="text-xs text-gray-500">{email}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#245442] text-white">
                <ShieldCheck size={20} />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

            {/* Welcome */}
            <section className="mb-9">
              <p className="text-sm font-medium text-[#A47B35]">
                ANNA FOUNDATIONS
              </p>

              <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Welcome to your Dashboard
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                Manage your foundation website, gallery and contact enquiries
                from one place.
              </p>
            </section>

            {/* Statistics */}
            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Website Overview
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Live information from your website database.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                  title="Total Photos"
                  value={stats.totalPhotos}
                  description="Photos in your gallery"
                  icon={<Images size={21} />}
                />

                <StatCard
                  title="Published Photos"
                  value={stats.publishedPhotos}
                  description="Visible on public website"
                  icon={<Eye size={21} />}
                />

                <StatCard
                  title="Total Messages"
                  value={stats.totalMessages}
                  description="Contact form submissions"
                  icon={<MessageSquare size={21} />}
                />

                <StatCard
                  title="Unread Messages"
                  value={stats.unreadMessages}
                  description="Messages awaiting review"
                  icon={<Mail size={21} />}
                />

              </div>
            </section>

            {/* Management */}
            <section className="mt-10">
              <div className="mb-5">
                <h2 className="text-base font-semibold text-gray-900">
                  Website Management
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Access the tools you need to manage your website.
                </p>
              </div>

              <div className="grid gap-5 lg:grid-cols-2">

                <ManagementCard
                  icon={<Images size={23} />}
                  title="Gallery Management"
                  description="Upload new photographs, organize your gallery, publish photos and manage existing images."
                  action="Manage Gallery"
                  onClick={() => router.push("/gallery")}
                />

                <ManagementCard
                  icon={<Mail size={23} />}
                  title="Contact Messages"
                  description="Read enquiries submitted through your website and keep track of unread messages."
                  action="View Messages"
                  onClick={() => router.push("/messages")}
                  badge={
                    stats.unreadMessages > 0
                      ? `${stats.unreadMessages} unread`
                      : undefined
                  }
                />

              </div>
            </section>

            {/* Quick Actions */}
            <section className="mt-10 rounded-2xl border border-[#E9E3D6] bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-base font-semibold text-gray-900">
                    Quick Actions
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Get started with common administration tasks.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => router.push("/gallery")}
                    className="flex items-center gap-2 rounded-xl bg-[#245442] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#193E30]"
                  >
                    <ImagePlus size={17} />
                    Upload Photos
                    <ArrowUpRight size={15} />
                  </button>

                  <button
                    onClick={() => router.push("/messages")}
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    <Mail size={17} />
                    Check Messages
                  </button>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-10 border-t border-gray-200 py-6">
              <p className="text-center text-xs text-gray-400">
                © {new Date().getFullYear()} ANNA FOUNDATIONS. Administration Portal.
              </p>
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F5F0] text-[#245442]">
          {icon}
        </div>
      </div>

      <p className="mt-5 text-3xl font-bold tracking-tight text-gray-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}

function ManagementCard({
  icon,
  title,
  description,
  action,
  onClick,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  onClick: () => void;
  badge?: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2F5F0] text-[#245442]">
          {icon}
        </div>

        {badge && (
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-gray-900">
        {title}
      </h3>

      <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-500">
        {description}
      </p>

      <button
        onClick={onClick}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#245442] hover:text-[#A47B35]"
      >
        {action}
        <ArrowUpRight size={16} />
      </button>
    </div>
  );
}

