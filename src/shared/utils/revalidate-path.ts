"use server";
import { revalidatePath } from "next/cache";
import { getPrivateRoute, PrivateRoute } from "@/config/routes";

export const revalidate = async (path: PrivateRoute) => {
  return await revalidatePath(getPrivateRoute({ route: path }));
};
