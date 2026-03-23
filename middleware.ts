import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// Define the strictly reserved Admin routes
const adminRoutes = [
  "/dashboard/financial",
  "/dashboard/executive",
  "/dashboard/sales",
  "/dashboard/marketing",
  "/dashboard/admin-control"
];

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    
    // 1. Unauthenticated Users: Redirect to the core login page (/)
    if (!token) {
      return NextResponse.redirect(new URL("/", req.url));
    }

    const path = req.nextUrl.pathname;
    const userRole = token.role as string; // 'ADMIN' or 'EMPLOYEE'

    // 2. Admin Routes check: See if current path overlaps with restricted routes
    const isAdminRoute = adminRoutes.some((route) => path.startsWith(route));

    // 3. Employee Redirect: Intercept Employees bypassing the UI to access Admin endpoints
    if (isAdminRoute && userRole === "EMPLOYEE") {
      return NextResponse.redirect(new URL("/dashboard/my-tasks", req.url));
    }

    // 4. Shared Routes: Let requests proceed normally for valid permutations (/dashboard/my-tasks, /dashboard/settings)
    return NextResponse.next();
  },
  {
    callbacks: {
      // By returning true here, we bypass NextAuth's default redirect behavior
      // and explicitly hand full execution control to the middleware function above.
      authorized: () => true,
    },
  }
);

export const config = {
  // Apply this Middleware strictly to /dashboard and all its nested sub-routes
  matcher: ["/dashboard/:path*"],
};
