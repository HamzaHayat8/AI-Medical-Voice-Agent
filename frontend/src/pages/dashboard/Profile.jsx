import React from "react";
import { useSelector } from "react-redux";
import { Button } from "../../components/common/button";
import { FacebookIcon, TwitterIcon } from "lucide-react";
import { useUpdateUserProfileMutation } from "../../features/auth/authApi";
import { toast } from "sonner";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);

  const [updateUserProfile, { isLoading }] = useUpdateUserProfileMutation();

  // ✅ Local state
  const [formData, setFormData] = React.useState({
    firstName: "",
    lastName: "",
    email: "",
    bio: "",
    socialLinks: {
      facebook: "",
      twitter: "",
    },
  });

  // ✅ Sync user → form
  React.useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        bio: user.bio || "",
        socialLinks: {
          facebook: user.socialLinks?.facebook || "",
          twitter: user.socialLinks?.twitter || "",
        },
      });
    }
  }, [user]);

  // ✅ Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "facebook" || name === "twitter") {
      setFormData((prev) => ({
        ...prev,
        socialLinks: {
          ...prev.socialLinks,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // ✅ Submit
  const handleSubmit = async () => {
    try {
      await updateUserProfile(formData).unwrap();
      toast.success("Profile updated successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile");  
    }
  };

  return (
    <div className="flex flex-1 rounded-2xl min-h-screen bg-slate-50 text-slate-800">
      <main className="flex-1 p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-8">
          <div className="h-40 bg-linear-to-br from-indigo-500 to-purple-500"></div>

          <div className="flex flex-wrap items-end gap-3 px-8 pb-6 relative">
            <div className="w-16 h-16 -mt-16 border-3 bg-linear-to-br from-blue-200 to-blue-400 border-black p-2 rounded-full">
              <h2 className="text-2xl text-center font-semibold text-white mt-1 capitalize">
                {formData.firstName?.charAt(0)}
                {formData.lastName?.charAt(0)}
              </h2>
            </div>

            <div className="flex-1 pb-2">
              <h1 className="text-xl font-semibold capitalize">
                {formData.firstName} {formData.lastName}
              </h1>
              <p className="text-slate-500">{user?.role}</p>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={isLoading}
              className="px-4 py-5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-semibold"
            >
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {/* Form */}
          <section className="md:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex gap-6 border-b border-slate-200 mb-6">
              <button className="pb-2 border-b-2 border-indigo-500 text-indigo-500 font-medium">
                General Info
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 text-sm text-slate-500">
                  First Name
                </label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-slate-500">
                  Last Name
                </label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2 text-sm text-slate-500">
                  Email
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block mb-2 text-sm text-slate-500">Bio</label>
                <textarea
                  name="bio"
                  rows="4"
                  value={formData.bio}
                  onChange={handleChange}
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="mb-5 text-lg font-semibold">Social Links</h3>

              <div className="flex items-center gap-3 mb-4">
                <FacebookIcon />
                <input
                  name="facebook"
                  value={formData.socialLinks.facebook}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg"
                />
              </div>

              <div className="flex items-center gap-3">
                <TwitterIcon />
                <input
                  name="twitter"
                  value={formData.socialLinks.twitter}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-lg"
                />
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
