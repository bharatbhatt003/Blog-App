export const authConfig = {
  pages: {
    signIn: "/dashboard/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      const isOnPosts = nextUrl.pathname.startsWith("/posts");

      if (isOnPosts) {
        if (isLoggedIn) return true;
        return false;
      }

      if (isOnDashboard) {
        if (
          nextUrl.pathname.startsWith("/dashboard/login") ||
          nextUrl.pathname.startsWith("/dashboard/register")
        ) {
          if (isLoggedIn) {
            return Response.redirect(new URL("/dashboard", nextUrl));
          }
          return true;
        }

        if (isLoggedIn) return true;
        return false;
      }

      return true;
    },
  },
};
