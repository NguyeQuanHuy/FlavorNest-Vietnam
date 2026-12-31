import { auth } from "@/auth"
export default auth
export const config = {
    matcher: ['/profile/:path*', '/favorites/:path*', '/account/:path*'],
}