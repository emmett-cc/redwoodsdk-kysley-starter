import { RequestInfo } from "rwsdk/worker";
import { Link } from "../components/Link"
import { db } from "@/db";

export async function Protected({ ctx }: RequestInfo) {
  const id = ctx?.user?.id
  const username = ctx?.user?.username  
  const user = (id) ? await db.user.findUnique({ where: { id } }) : { displayName: ''};
  const displayName = user?.displayName
  
  return (
    <div className="text-center">
      <h1>
        {username
          ? `Welcome ${username}`
          : "Please Login"}
      </h1>
      <div>
        <Link href="/">Home</Link> |
          {!username && <Link href="/user/login">Login</Link>}
          {username && <Link href="/user/logout">Logout</Link>}
      </div>
    </div>
  );
}
