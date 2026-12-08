
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminSidebar from "@/components/admin/AdminSidebar";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function AdminMessagesPage() {
  const router = useRouter();

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const supabase = createClient();

  async function loadMessages() {
    setLoading(true);
    setError("");

    const { data: { user } } = await supabase.auth.getUser();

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

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError("Unable to load messages. Please try again.");
    } else {
      setMessages(data ?? []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function markAsRead(id: string) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ is_read: true })
      .eq("id", id);

    if (error) {
      setError("Unable to update message status.");
      return;
    }

    setMessages((previous) =>
      previous.map((message) =>
        message.id === id
          ? { ...message, is_read: true }
          : message
      )
    );
  }

  const unreadCount = messages.filter(
    (message) => !message.is_read
  ).length;

  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-6xl">

          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              ANNA FOUNDATIONS
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              Contact Messages
            </h1>

            <p className="mt-2 text-gray-500">
              Manage enquiries received through your website.
            </p>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">Total Messages</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">
                {messages.length}
              </p>
            </div>

            <div className="rounded-xl border bg-white p-5 shadow-sm">
              <p className="text-sm text-gray-500">Unread Messages</p>
              <p className="mt-2 text-3xl font-bold text-amber-700">
                {unreadCount}
              </p>
            </div>
          </div>

          {error && (
            <p className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {loading ? (
            <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
              Loading messages...
            </div>
          ) : messages.length === 0 ? (
            <div className="rounded-xl border bg-white p-10 text-center">
              <h2 className="text-lg font-semibold text-gray-800">
                No messages yet
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Website enquiries will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message) => (
                <article
                  key={message.id}
                  className="rounded-xl border bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-lg font-semibold text-gray-900">
                          {message.name}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            message.is_read
                              ? "bg-gray-100 text-gray-600"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {message.is_read ? "Read" : "Unread"}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-gray-600">
                        {message.email}
                      </p>

                      {message.phone && (
                        <p className="mt-1 text-sm text-gray-600">
                          {message.phone}
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-gray-500">
                      {new Date(message.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-5 border-t pt-4">
                    <h3 className="font-semibold text-gray-800">
                      {message.subject || "General Enquiry"}
                    </h3>

                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                      {message.message}
                    </p>
                  </div>

                  {!message.is_read && (
                    <button
                      onClick={() => markAsRead(message.id)}
                      className="mt-5 rounded-lg bg-green-800 px-4 py-2 text-sm font-medium text-white hover:bg-green-900"
                    >
                      Mark as Read
                    </button>
                  )}
                </article>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
