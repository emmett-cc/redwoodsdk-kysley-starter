import { RequestInfo } from "rwsdk/worker";

export async function PrivacyPolicy({ ctx }: RequestInfo) {  
  return (
    <div className="text-center">
      <h1>
        Privacy Policy
      </h1>
    </div>
  );
}
