// app/dashboard/[slug]/page.tsx
// something like /dashboard/admin sectional pages

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DashboardDetailPage({ params }: PageProps) {
  const { slug } = await params;
  console.log("dash slug ::::::::: ", slug);
  const cookieStore = await cookies();
  const userRole = cookieStore.get("user_role")?.value || "viewer";

  // Hard server-side layout enforcement - showing per page implementation
  //   if (userRole !== "admin") {
  //     redirect("/403");
  //   }

  return (
    <main>
      <div
        style={{
          padding: "14px 24px",
          width: "99%",
          maxWidth: 700,
          margin: "0 auto",
          color: "#64748b",
        }}
      >
        <h2 style={{ fontSize: 18, paddingBottom: 14 }}>
          This is the Admin Section ..
        </h2>

        <p style={{ fontSize: 18, paddingBottom: 10 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          pellentesque massa non lectus fringilla facilisis. Morbi quis vehicula
          risus, id molestie nisi. Praesent sodales sodales dignissim.
          Pellentesque cursus odio sit amet odio laoreet suscipit in a ante.
          Morbi non dui sodales, convallis est vel, faucibus purus.
        </p>

        <ol style={{ paddingLeft: 18 }}>
          <li>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</li>
          <li>
            Nulla sagittis mi nec ante consequat, ac interdum metus rhoncus.
          </li>
          <li>Sed id ligula a orci rutrum ultrices consectetur et magna.</li>
        </ol>
      </div>
    </main>
  );
}
