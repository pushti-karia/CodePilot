// Animated loading spinner with message
const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
    <div className="relative w-12 h-12">
      <div className="absolute inset-0 rounded-full border-2 border-violet-500/20" />
      <div className="absolute inset-0 rounded-full border-2 border-t-violet-500 animate-spin" />
    </div>
    <div className="text-center">
      <p className="text-gray-300 font-medium">Analyzing your code...</p>
      <p className="text-gray-500 text-sm mt-1">AI is reading line by line</p>
    </div>
  </div>
);

export default LoadingSpinner;
