import { Loader2, MapPin, Building2, AlignLeft } from "lucide-react";
import { useState } from "react";
import { useCreateMallMutation } from "../../redux/Mall/mallApi";
import { useNavigate } from "react-router-dom";
import { useSnackbar } from "../../context/useSnackBar";

const CreateMallPage = () => {
  const navigate = useNavigate();
  const [createMall, { isLoading: isCreating }] = useCreateMallMutation();
  const { showSnackbar } = useSnackbar();

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    about: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Sends the full object { name, location, about } as JSON body
      const res = await createMall(formData).unwrap();
      showSnackbar(res.message, "success");
      navigate("/mall/myMalls");
    } catch (err) {
      showSnackbar(err.data.message, "error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-20">
      <header className="mb-12 text-center">
        <div className="inline-block p-4 bg-indigo-50 text-indigo-600 rounded-3xl mb-6">
          <Building2 size={32} />
        </div>
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
          Create New <span className="text-indigo-600">Mall</span>
        </h1>
        <p className="text-gray-500 mt-2">
          Provide the details and description for your new destination.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 p-10 rounded-[3rem] shadow-xl shadow-gray-100/50 space-y-8"
      >
        {/* Mall Name */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">
            Mall Name
          </label>
          <input
            required
            className="w-full mt-2 px-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-lg font-medium"
            placeholder="e.g. Ducket & Sons"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        {/* Location */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">
            Location
          </label>
          <div className="relative mt-2">
            <MapPin
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              required
              className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-lg font-medium"
              placeholder="e.g. Lucknow"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
            />
          </div>
        </div>

        {/* About Section */}
        <div>
          <label className="text-xs font-black uppercase tracking-widest text-gray-400 ml-2">
            About the Mall
          </label>
          <div className="relative mt-2">
            <AlignLeft
              className="absolute left-5 top-6 text-gray-400"
              size={20}
            />
            <textarea
              required
              rows={4}
              className="w-full pl-14 pr-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-lg font-medium resize-none"
              placeholder="Describe the phygital experience, amenities, and vibe..."
              value={formData.about}
              onChange={(e) =>
                setFormData({ ...formData, about: e.target.value })
              }
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isCreating}
          className="w-full py-5 bg-gray-900 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all active:scale-[0.98] disabled:bg-gray-400"
        >
          {isCreating ? (
            <>
              <Loader2 className="animate-spin" />
              <span>Registering...</span>
            </>
          ) : (
            <span>Create Mall</span>
          )}
        </button>
      </form>
    </div>
  );
};

export default CreateMallPage;
