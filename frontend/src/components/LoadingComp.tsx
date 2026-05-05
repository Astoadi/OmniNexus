const LoadingComp = () => {
  return (
    <div className="flex h-64 items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
      <span className="ml-4 text-lg font-medium text-gray-600">
        Fetching ...
      </span>
    </div>
  );
};

export default LoadingComp;
