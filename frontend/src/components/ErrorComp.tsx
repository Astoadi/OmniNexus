const ErrorComp = () => {
  return (
    <div className="rounded-lg bg-red-50 p-6 text-center text-red-600">
      <p className="font-bold">Error loading Items</p>
      <button
        onClick={() => window.location.reload()}
        className="mt-2 text-sm underline"
      >
        Try Refreshing
      </button>
    </div>
  );
};

export default ErrorComp;
