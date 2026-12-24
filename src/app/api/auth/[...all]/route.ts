// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);
