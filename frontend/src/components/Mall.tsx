import { MapPin } from "lucide-react"; // npm install lucide-react
import type { Mall } from "../types/Mall";

const MallComp = ({ malls }: { malls: Mall }) => {
  return (
    <div className="group bg-white rounded-[2.5rem] border border-gray-200 overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-500 flex flex-col h-full">
      {/* Image Section with Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={
            malls.imageUrl ||
            "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JleSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D"
          }
          alt={malls.name}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

        {/* Location Badge on Image */}
        <div className="absolute bottom-4 left-6 flex items-center gap-2 text-white">
          <MapPin size={16} className="text-indigo-400" />
          <span className="text-sm font-medium tracking-wide">
            {malls.location}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8 flex flex-col flex-grow">
        <h2 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
          {malls.name}
        </h2>

        <p className="text-gray-500 leading-relaxed text-sm line-clamp-3 mb-8 flex-grow">
          {malls.about}
        </p>
      </div>
    </div>
  );
};

export default MallComp;
