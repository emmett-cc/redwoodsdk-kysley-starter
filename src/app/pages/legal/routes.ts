import { route } from "rwsdk/router";
import { TermsOfUse } from "./TermsOfUse";
import { PrivacyPolicy } from "./PrivacyPolicy";

export const legalRoutes = [
  route("/terms", [TermsOfUse]),
  route("/privacy", [PrivacyPolicy]),
];
