
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { Upload, ImagePlus, Trash2, Eye, EyeOff } from "lucide-react";


type GalleryPhoto = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  storage_path: string | null;
  category: string;
  is_published: boolean;
  media_type: "image" | "video";
  created_at: string;
};


export default function AdminGalleryPage() {
  const router = useRouter();

  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Activities");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const supabase = createClient();

  async function checkAdmin() {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return false;
    }

    const { data, error } = await supabase.rpc("is_admin");

    if (error || !data) {
      await supabase.auth.signOut();
      router.replace("/login");
      return false;
    }

    setIsAdmin(true);
    return true;
  }

  async function loadPhotos() {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setPhotos(data ?? []);
  }

  useEffect(() => {
    async function initialize() {
      const authorized = await checkAdmin();

      if (authorized) {
        await loadPhotos();
        setLoading(false);
      }
    }

    initialize();
  }, []);

async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setMessage("");

  if (!file || !title.trim()) {
    setMessage("Please enter a title and select a media file.");
    return;
  }

  const allowedTypes: Record<string, string[]> = {
    "image/jpeg": ["jpg", "jpeg"],
    "image/png": ["png"],
    "image/webp": ["webp"],
    "video/mp4": ["mp4"],
    "video/webm": ["webm"],
    "video/quicktime": ["mov"],
  };

  const extension = file.name.split(".").pop()?.toLowerCase();

  if (
    !extension ||
    !allowedTypes[file.type]?.includes(extension)
  ) {
    setMessage("Please select a supported image or video file.");
    return;
  }

  const isVideo = file.type.startsWith("video/");
  const mediaType = isVideo ? "video" : "image";
  const maxSize = isVideo
    ? 100 * 1024 * 1024
    : 5 * 1024 * 1024;

  if (file.size > maxSize) {
    setMessage(
      isVideo
        ? "Video size must be 100 MB or less."
        : "Image size must be 5 MB or less."
    );
    return;
  }

  setUploading(true);

  const bucket = isVideo ? "gallery-videos" : "gallery-photos";

  try {
    const storagePath = `${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(storagePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      setMessage(uploadError.message);
      return;
    }

    const { data: publicData } = supabase.storage
      .from(bucket)
      .getPublicUrl(storagePath);

    const { error: insertError } = await supabase
      .from("gallery")
      .insert({
        title: title.trim(),
        description: description.trim() || null,
        category,
        image_url: publicData.publicUrl,
        storage_path: storagePath,
        media_type: mediaType,
        is_published: false,
      });

    if (insertError) {
      await supabase.storage.from(bucket).remove([storagePath]);
      setMessage(insertError.message);
      return;
    }

    setTitle("");
    setDescription("");
    setCategory("Activities");
    setFile(null);

    const input = document.getElementById(
      "gallery-file"
    ) as HTMLInputElement | null;

    if (input) input.value = "";

    setMessage(
      isVideo
        ? "Video uploaded successfully. It is saved as a draft."
        : "Photo uploaded successfully. It is saved as a draft."
    );

    await loadPhotos();
  } catch (error) {
    console.error("Media upload error:", error);
    setMessage("Something went wrong while uploading the media.");
  } finally {
    setUploading(false);
  }
}

  async function togglePublish(photo: GalleryPhoto) {
    const { error } = await supabase
      .from("gallery")
      .update({ is_published: !photo.is_published })
      .eq("id", photo.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    await loadPhotos();
  }

  async function deletePhoto(photo: GalleryPhoto) {
    const confirmed = window.confirm(
      `Delete "${photo.title}" permanently?`
    );

    if (!confirmed) return;

    const { error: deleteError } = await supabase
      .from("gallery")
      .delete()
      .eq("id", photo.id);

    if (deleteError) {
      setMessage(deleteError.message);
      return;
    }

    if (photo.storage_path) {
     const bucket =
  photo.media_type === "video"
    ? "gallery-videos"
    : "gallery-photos";

const { error: storageError } = await supabase.storage
  .from(bucket)
  .remove([photo.storage_path]);

      if (storageError) {
        setMessage(
  "Gallery record deleted, but the stored media could not be removed: " +
    storageError.message
);
        await loadPhotos();
        return;
      }
    }

    setMessage("Media deleted successfully.");
    await loadPhotos();
  }

  if (loading || !isAdmin) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        Checking admin access...
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Gallery Management
            </h1>
            <p className="mt-2 text-gray-500">
              Upload and manage ANNA FOUNDATIONS media.
            </p>
          </div>

          <section className="mt-8 rounded-xl border bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <ImagePlus className="text-blue-700" size={25} />
<h2 className="text-xl font-semibold">Upload New Media</h2>
            </div>

            <form onSubmit={handleUpload} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Media Title
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  maxLength={100}
                  placeholder="Enter media title"
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  maxLength={500}
                  rows={3}
                  placeholder="Describe this media"
                  className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-lg border bg-white px-4 py-3"
                >
                  <option value="Food Distribution">Food Distribution</option>
<option value="Orphans & Children">Orphans & Children</option>
<option value="Widows & Families">Widows & Families</option>
<option value="Elderly Care">Elderly Care</option>
<option value="Medical Assistance">Medical Assistance</option>
<option value="Community Support">Community Support</option>
                </select>
              </div>

              <div>
                
<label className="mb-2 block text-sm font-medium">
  Select Photo or Video
</label>

<input
  id="gallery-file"
  type="file"
  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
  required
  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
  className="w-full rounded-lg border p-3"
/>

<p className="mt-2 text-xs text-gray-500">
  Images: JPG, PNG, WEBP (maximum 5 MB).
  Videos: MP4, WEBM, MOV (maximum 100 MB).
</p>

              </div>

              {message && (
                <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
                  {message}
                </p>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Upload size={18} />
{uploading ? "Uploading..." : "Upload Media"}
              </button>
            </form>
          </section>

          <section className="mt-10">
            <h2 className="mb-5 text-xl font-semibold">
Uploaded Media ({photos.length})
            </h2>

            {photos.length === 0 ? (
              <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                No media uploaded yet.
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {photos.map((photo) => (
                  <article
                    key={photo.id}
                    className="overflow-hidden rounded-xl border bg-white shadow-sm"
                  >
                
{photo.media_type === "video" ? (
  <video
    src={photo.image_url}
    controls
    preload="metadata"
    className="h-52 w-full bg-black object-contain"
  >
    Your browser does not support video playback.
  </video>
) : (
  <img
    src={photo.image_url}
    alt={photo.title}
    className="h-52 w-full object-cover"
  />
)}


                    <div className="space-y-3 p-4">
                      <h3 className="font-semibold">{photo.title}</h3>
                      <p className="text-sm text-gray-500">
                        {photo.category}
                      </p>
                      <p className="text-sm text-gray-600">
                        {photo.description}
                      </p>

                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          photo.is_published
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
{photo.media_type === "video" ? "Video" : "Photo"} ·{" "}
{photo.is_published ? "Published" : "Draft"}
                      </span>

                      <div className="flex flex-wrap gap-2 pt-2">
                        <button
                          onClick={() => togglePublish(photo)}
                          className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-gray-50"
                        >
                          {photo.is_published ? (
                            <><EyeOff size={16} /> Unpublish</>
                          ) : (
                            <><Eye size={16} /> Publish</>
                          )}
                        </button>

                        <button
                          onClick={() => deletePhoto(photo)}
                          className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
