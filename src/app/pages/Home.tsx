import { RequestInfo } from "rwsdk/worker";
import { Link } from "../components/Link"
import { env } from "cloudflare:workers";

export async function Home({ ctx }: RequestInfo) {
  const id = ctx?.user?.id
  const username = ctx?.user?.username  
  
  return (
    <div className="text-center">
      <h1>
        {env.WEBAUTHN_APP_NAME || 'Kysely Starter'}
      </h1>
      <div>
          <Link href="/protected">Test Protected</Link> |
          <Link href="/legal/terms">Terms of Use</Link> |
          <Link href="/legal/privacy">Privacy Policy</Link> |
          {!username && <Link href="/user/login">Login</Link>}
          {username && <Link href="/user/logout">Logout</Link>}
      </div>
    </div>
  );
}
