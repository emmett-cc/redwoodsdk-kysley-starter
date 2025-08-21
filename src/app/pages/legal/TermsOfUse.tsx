import { RequestInfo } from "rwsdk/worker";

export async function TermsOfUse({ ctx }: RequestInfo) {  
  return (
    <div className="text-center">
      <h1>
        Terms of Use
      </h1>
    </div>
  );
}
