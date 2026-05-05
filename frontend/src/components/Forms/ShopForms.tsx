import React from "react";
import { useForm } from "react-hook-form";
import {
  Package,
  BarChart3,
  Database,
  Save,
  UploadCloud,
  Hash,
  LayoutGrid,
} from "lucide-react";

// Reusable Minimal Input Component
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: React.ReactNode;
  error?: string;
}

const MinimalInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, icon, error, ...props }, ref) => (
    <div>
      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors">
          {icon}
        </div>
        <input
          ref={ref}
          className="w-full p-4 pl-12 border border-gray-100 rounded-xl bg-gray-50 focus:ring-2 focus:ring-indigo-200 focus:bg-white focus:border-indigo-300 transition-all outline-none text-gray-900 font-semibold"
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-red-500 mt-1 pl-1 font-bold">! {error}</p>
      )}
    </div>
  ),
);

MinimalInput.displayName = "MinimalInput";

// -- UPDATE QTY FORM (Updated for newQty Protocol) --
interface UpdateQtyFormProps {
  onSubmit: (newQty: number) => Promise<void>;
  isLoading: boolean;
  productId?: string | null;
}

export const UpdateQtyForm: React.FC<UpdateQtyFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<{ newQty: number }>();

  const onFormSubmit = (data: { newQty: number }) => {
    // Explicitly passing newQty as required by your PATCH protocol
    onSubmit(Number(data.newQty));
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
      <MinimalInput
        {...register("newQty", {
          required: "Qty protocol is mandatory",
          min: { value: 0, message: "Quantity cannot be negative" },
        })}
        label="New Physical Quantity"
        type="number"
        placeholder="Enter new quantity"
        icon={<Hash size={20} />}
        error={errors.newQty?.message}
      />
      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 py-5 bg-indigo-600 text-white rounded-2xl font-bold font-['Orbitron'] tracking-widest text-sm hover:bg-black active:scale-[0.98] transition-all disabled:opacity-50 shadow-lg shadow-indigo-100"
      >
        <Save size={18} />
        {isLoading ? "SYNCING NODE..." : "SYNC PROTOCOL"}
      </button>
    </form>
  );
};

// -- CREATE PRODUCT FORM (Handles form-data as per image_4a32fc.png) --
interface CreateProductFormProps {
  onSubmit: (formData: FormData) => Promise<void>;
  isLoading: boolean;
}

interface CreateProductInputs {
  productImage: FileList;
  name: string;
  description: string;
  price: number;
  qty: number;
  category: string;
}

// -- CREATE PRODUCT FORM (Full Implementation) --
export const CreateProductForm: React.FC<CreateProductFormProps> = ({
  onSubmit,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductInputs & { productImage: FileList }>();

  const onFormSubmit = (data: CreateProductInputs) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("price", data.price.toString());
    formData.append("qty", data.qty.toString());
    formData.append("category", data.category);

    // Appending the image file from the FileList
    if (data.productImage && data.productImage[0]) {
      formData.append("productImage", data.productImage[0]);
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-5">
      {/* Asset Image Upload Section */}
      <div className="flex flex-col">
        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">
          Asset Visual (Image)
        </label>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors pointer-events-none">
            <UploadCloud size={20} />
          </div>
          <input
            type="file"
            accept="image/*"
            {...register("productImage", {
              required: "Visual asset is required",
            })}
            className="w-full p-4 pl-12 border border-dashed border-gray-200 rounded-xl bg-gray-50/50 hover:bg-white hover:border-indigo-300 transition-all outline-none text-xs text-gray-500 file:mr-4 file:py-1 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:uppercase file:bg-indigo-50 file:text-indigo-600 cursor-pointer"
          />
        </div>
        {errors.productImage && (
          <p className="text-xs text-red-500 mt-1 pl-1 font-bold">
            ! {errors.productImage.message}
          </p>
        )}
      </div>

      <MinimalInput
        {...register("name", { required: "Asset Name is required" })}
        label="Asset Name"
        placeholder="e.g., MacBook Pro"
        icon={<Package size={20} />}
        error={errors.name?.message}
      />

      <MinimalInput
        {...register("description", { required: "Description is required" })}
        label="Detailed Description"
        placeholder="High-performance workstation..."
        icon={<Database size={20} />}
        error={errors.description?.message}
      />

      <div className="grid grid-cols-2 gap-6">
        <MinimalInput
          {...register("price", { required: "Price is required", min: 0.01 })}
          label="Price (INR)"
          type="number"
          step="0.01"
          icon={<BarChart3 size={20} />}
          error={errors.price?.message}
        />
        <MinimalInput
          {...register("qty", { required: "QTY is required", min: 1 })}
          label="Initial QTY"
          type="number"
          icon={<Package size={20} />}
          error={errors.qty?.message}
        />
      </div>

      <div className="flex flex-col">
        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1 block">
          Asset Category
        </label>
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors pointer-events-none">
            <LayoutGrid size={20} />
          </div>
          <select
            {...register("category", {
              required: "Category selection is mandatory",
            })}
            className="w-full p-4 pl-12 border border-gray-100 rounded-xl bg-gray-50 focus:ring-2 focus:ring-indigo-200 focus:bg-white focus:border-indigo-300 transition-all outline-none text-gray-900 font-semibold appearance-none cursor-pointer"
          >
            <option value="" disabled>
              Select Sector
            </option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="home_living">Home & Living</option>
            <option value="beauty">Beauty</option>
            <option value="grocery">Grocery</option>
            <option value="toys">Toys</option>
            <option value="other">Other</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-[8px]">
            ▼
          </div>
        </div>
        {errors.category && (
          <p className="text-xs text-red-500 mt-1 pl-1 font-bold">
            ! {errors.category.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-3 mt-8 py-5 bg-gray-900 text-white rounded-2xl font-bold font-['Orbitron'] tracking-widest text-sm hover:bg-indigo-600 active:scale-[0.95] transition-all disabled:opacity-50 shadow-xl"
      >
        <UploadCloud size={18} />
        {isLoading ? "DEPLOYING RESOURCE..." : "DEPLOY ASSET"}
      </button>
    </form>
  );
};
