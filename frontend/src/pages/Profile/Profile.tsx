import { Skeleton } from "boneyard-js/react";
import { Calendar, Mail, User } from "lucide-react";
import { lazy } from "react";
import { useGetProfileQuery } from "../../redux/User/userApi";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));

const ProfilePage = () => {
  const { data: userResponse, isLoading, isError } = useGetProfileQuery();

  if (isError) return <ErrorComp />;

  const user = userResponse?.data;

  // 1. Define the Fixture for the Skeleton
  const ProfileFixture = (
    <div className="bg-gradient-to-br from-white via-indigo-50 to-gray-100 rounded-[3rem] p-10 border border-gray-100 shadow-lg animate-pulse transition-all duration-300">
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 bg-gray-200 rounded-full mb-6 shadow-md" />
        <div className="h-8 w-48 bg-gray-200 rounded-lg mb-2" />
        <div className="h-4 w-32 bg-gray-100 rounded-lg" />
      </div>
      <div className="mt-12 space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-16 bg-gray-100 rounded-2xl w-full shadow-sm" />
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 min-h-screen bg-gradient-to-br from-indigo-50/40 via-white to-gray-100/60 rounded-3xl shadow-xl">
      <header className="mb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tighter uppercase drop-shadow-md">
          Identity <span className="text-indigo-600">Vault</span>
        </h1>
        <p className="text-gray-500 mt-2 uppercase text-[10px] font-bold tracking-[0.3em]">
          Secure Phygital Profile
        </p>
      </header>

      {/* REMOVED name="profileSection" to force use of local fixture */}
      <Skeleton
        name="profile-vault-section"
        loading={isLoading}
        fixture={ProfileFixture}
      >
        {user && (
          <div className="min-w-[340px] sm:min-w-[400px] bg-white/90 rounded-[3rem] p-8 sm:p-10 shadow-2xl border border-gray-100 relative overflow-hidden group transition-all duration-300 hover:shadow-indigo-200">
            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50/70 rounded-bl-[10rem] -mr-10 -mt-10 blur-sm" />

            <div className="flex flex-col items-center relative z-10">
              <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-indigo-400 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-indigo-200/60 border-4 border-white group-hover:scale-105 transition-transform duration-300">
                <User size={64} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight drop-shadow-sm">
                {user.name}
              </h2>
              <span className="mt-1 px-4 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-indigo-100 shadow-sm">
                {user.role || "Citizen"}
              </span>
            </div>

            <div className="mt-12 space-y-4">
              <ProfileItem
                icon={<Mail size={20} />}
                label="Primary Email"
                value={user.email}
              />
              <ProfileItem
                icon={<Calendar size={20} />}
                label="Member Since"
                value={
                  user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                        month: "long",
                        year: "numeric",
                      })
                    : "N/A"
                }
              />
            </div>

            {/* <button className="w-full mt-10 py-5 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all active:scale-[0.98] shadow-lg shadow-indigo-100">
              <Edit3 size={18} />
              Modify Identity Details
            </button> */}
          </div>
        )}
      </Skeleton>
    </div>
  );
};

// Helper Component for Profile Rows
interface ProfileItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  isCode?: boolean;
}

const ProfileItem = ({ icon, label, value, isCode }: ProfileItemProps) => (
  <div className="flex items-center gap-5 p-5 bg-gradient-to-r from-gray-50/80 via-white to-indigo-50/60 rounded-3xl border border-transparent hover:border-indigo-200 transition-all group shadow-sm hover:shadow-md">
    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 group-hover:text-indigo-600 shadow group-hover:shadow-indigo-100 transition-colors duration-200">
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-indigo-500 transition-colors duration-200">
        {label}
      </span>
      <span
        className={`text-gray-900 font-bold ${isCode ? "font-mono text-sm tracking-tight" : "text-md"} group-hover:text-indigo-700 transition-colors duration-200`}
      >
        {value}
      </span>
    </div>
  </div>
);

export default ProfilePage;
