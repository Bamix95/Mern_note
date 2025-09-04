import { ZapIcon } from "lucide-react";

const RateLimitedUi = () => {
  return (
    <div className="max-w-4xl w-full mx-auto px-4 py-8">
      <div className="bg-gray-50/50 border border-gray-300/30 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row items-center p-6">
          <div className="flex-shrink-0 bg-gray-50 p-4 rounded-full mb-4 md:mb-0 md:mr-6">
            <ZapIcon className="size-10 text-orange-600" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Rate Limit Reached</h3>
            <p className="text-orange-500 mb-1">
              You've made too many requests in a short period. please wait a
              moment.
            </p>
            <p className="text-orange-500/90">
              Try again in a few seconds for the best experience
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUi;
