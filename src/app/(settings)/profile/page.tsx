"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/shared/context/LanguageContext";
import { getCurrentUser, getProfile, updateProfile } from "@/shared/lib/authService";
import { supabase } from "@/shared/lib/supabase";
import type { Profile } from "@/shared/lib/database.types";

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function SettingsPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");

  // Form state
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  // Translation helper
  const t = {
    settings: language === "ar" ? "الإعدادات" : "Settings",
    manage: language === "ar" ? "إدارة معلومات حسابك التفضيلات" : "Manage your account information and preferences",
    profilePic: language === "ar" ? "صورة الملف الشخصي" : "Profile Picture",
    accountDetails: language === "ar" ? "تفاصيل الحساب" : "Account Details",
    fullName: language === "ar" ? "الاسم الكامل" : "Full Name",
    enterFullName: language === "ar" ? "أدخل اسمك الكامل" : "Enter your full name",
    emailAddress: language === "ar" ? "عنوان البريد الإلكتروني" : "Email Address",
    contactSupport: language === "ar" ? "اتصل بالدعم لتغيير البريد الإلكتروني" : "Contact support to change email",
    accountInfo: language === "ar" ? "معلومات الحساب" : "Account Information",
    accountCreated: language === "ar" ? "تم إنشاء الحساب" : "Account Created",
    lastUpdated: language === "ar" ? "آخر تحديث" : "Last Updated",
    chooseImage: language === "ar" ? "اختر صورة" : "Choose Image",
    uploading: language === "ar" ? "جاري التحميل..." : "Uploading...",
    imageTypes: language === "ar" ? "JPG أو PNG أو GIF. الحد الأقصى 5 ميجابايت." : "JPG, PNG or GIF. Max 5MB.",
    saveChanges: language === "ar" ? "حفظ التغييرات" : "Save Changes",
    saving: language === "ar" ? "جاري الحفظ..." : "Saving...",
    back: language === "ar" ? "عودة" : "Back",
    home: language === "ar" ? "الرئيسية" : "Home",
    success: language === "ar" ? "تم تحديث الملف الشخصي بنجاح" : "Profile updated successfully",
    uploadSuccess: language === "ar" ? "تم تحديث صورة الملف الشخصي بنجاح" : "Profile picture updated successfully",
  };

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const user = await getCurrentUser();
        if (!user) {
          router.push("/auth/login");
          return;
        }

        setUserEmail(user.email || "");
        const userProfile = await getProfile(user.id);
        if (userProfile) {
          setProfile(userProfile);
          setFullName(userProfile.full_name || "");
          setAvatarUrl(userProfile.avatar_url || "");
          setAvatarPreview(userProfile.avatar_url || "");
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
        router.push("/auth/login");
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profile) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setSuccessMessage("");
      alert("Please select an image file");
      return;
    }

    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be less than 2MB");
      return;
    }

    setIsUploading(true);
    try {
      // Create a unique file name
      const fileExt = file.name.split(".").pop();
      const fileName = `${profile.id}-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      // Upload to Supabase Storage with better error handling
      try {
        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(filePath, file, { upsert: true });

        if (uploadError) {
          console.error("Upload error:", uploadError);
          throw new Error(uploadError.message || "Storage upload failed");
        }
      } catch (storageError) {
        console.error("Storage error:", storageError);
        throw new Error("Failed to upload to storage. Please try again.");
      }

      // Get public URL
      const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
      const publicUrl = data.publicUrl;

      // Update profile with new avatar URL
      const updated = await updateProfile({
        avatar_url: publicUrl,
      });

      setProfile(updated);
      setAvatarUrl(publicUrl);
      setAvatarPreview(publicUrl);
      setSuccessMessage(t.uploadSuccess);
      setTimeout(() => setSuccessMessage(""), 3000);

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Upload failed:", error);
      const errorMsg = error instanceof Error ? error.message : "Failed to upload image. Please try again.";
      alert(errorMsg);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    setIsSaving(true);
    setSuccessMessage("");

    try {
      const updated = await updateProfile({
        full_name: fullName,
      });

      setProfile(updated);
      setSuccessMessage(t.success);
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Failed to update profile:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Don't show loading state - render form immediately like Stripe
  // Form inputs will be disabled while data loads, form still visible

  // Show error only if we explicitly failed to load AND we're not still loading
  if (!isLoading && !profile) {
    return (
      <motion.div
        className="flex-1 overflow-y-auto"
        initial="hidden"
        animate="visible"
        variants={pageVariants}
      >
        <div className="px-8 lg:px-12 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="p-6 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300">
              Failed to load profile. Please try again.
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  const initials = fullName
    ? fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <motion.div
      className="flex-1 overflow-y-auto"
      initial="hidden"
      animate="visible"
      variants={pageVariants}
    >
      <div className="px-8 lg:px-12 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Navigation - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-2 mb-8">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 px-3 py-1.5 hover:bg-zinc-800/50 rounded-lg transition-all"
            >
              {t.home}
            </Link>
            <span className="text-zinc-700">/</span>
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-100">{t.settings}</span>
          </div>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-zinc-100 mb-2">{t.settings}</h1>
            <p className="text-zinc-400">{t.manage}</p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm"
            >
              ✓ {successMessage}
            </motion.div>
          )}

          {/* Profile Form */}
          <form onSubmit={handleSaveProfile} className="space-y-8">
            {/* Avatar Upload Section */}
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-zinc-100 mb-6">{t.profilePic}</h3>

              <div className="flex items-center gap-8">
                {/* Avatar Display */}
                <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-zinc-800 to-zinc-900 border-2 border-zinc-700 flex items-center justify-center shrink-0 overflow-hidden">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-5xl font-bold text-zinc-100">{initials}</span>
                  )}
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full border-2 border-zinc-100 border-t-transparent animate-spin" />
                    </div>
                  )}
                </div>

                {/* Upload Area */}
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    disabled={isUploading || !profile}
                    className="hidden"
                  />
                  <motion.button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading || isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-6 py-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? t.uploading : t.chooseImage}
                  </motion.button>
                  <p className="text-xs text-zinc-500 mt-3">
                    {t.imageTypes}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Section */}
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-zinc-100 mb-6">{t.accountDetails}</h3>

              <div className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    {t.fullName}
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={isLoading}
                    placeholder={t.enterFullName}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-800/50 border border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Email (Read-only) */}
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    {t.emailAddress}
                  </label>
                  <div className="w-full px-4 py-3 rounded-lg bg-zinc-800/50 border border-zinc-700 text-zinc-400">
                    {userEmail}
                  </div>
                  <p className="text-xs text-zinc-500 mt-2">
                    {t.contactSupport}
                  </p>
                </div>
              </div>
            </div>

            {/* Account Info Section */}
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-zinc-100 mb-6">{t.accountInfo}</h3>

              <div className="space-y-4">
                {/* Account Created */}
                <div className="flex items-center justify-between py-4 border-b border-white/10">
                  <div>
                    <p className="text-sm text-zinc-400">{t.accountCreated}</p>
                    <p className="text-zinc-100 font-medium">
                      {profile?.created_at
                        ? new Date(profile.created_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "—"}
                    </p>
                  </div>
                </div>

                {/* Last Updated */}
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="text-sm text-zinc-400">{t.lastUpdated}</p>
                    <p className="text-zinc-100 font-medium">
                      {profile?.updated_at
                        ? new Date(profile.updated_at).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <motion.button
                type="submit"
                disabled={isSaving || isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 px-6 py-3 rounded-lg bg-zinc-100 text-zinc-950 font-semibold hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-zinc-950 border-t-transparent animate-spin" />
                    {t.saving}
                  </span>
                ) : (
                  t.saveChanges
                )}
              </motion.button>
              <motion.button
                type="button"
                onClick={() => router.push("/")}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 font-semibold transition-colors"
              >
                {t.back}
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
