import { prisma } from "@/lib/db/prisma";
import { getAuthSession } from "@/modules/auth/helpers";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  const session = await getAuthSession();

  return {
    session,
    db: prisma,
    ...opts,
  };
};
