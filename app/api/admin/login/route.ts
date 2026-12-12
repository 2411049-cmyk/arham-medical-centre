
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { supabaseAdmin } from "@/lib/supabase/admin";

const noCacheHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  Pragma: "no-cache",
};

function invalidCredentials() {
  return NextResponse.json(
    { error: "Invalid username or password." },
    { status: 401, headers: noCacheHeaders }
  );
}

function serverError(message = "Unable to sign in. Please try again.") {
  return NextResponse.json(
    { error: message },
    { status: 500, headers: noCacheHeaders }
  );
}

export async function POST(request: NextRequest) {
  try {
    // Parse the submitted login details.
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request. Please try again." },
        { status: 400, headers: noCacheHeaders }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      !("username" in body) ||
      !("password" in body)
    ) {
      return NextResponse.json(
        { error: "Please enter your username and password." },
        { status: 400, headers: noCacheHeaders }
      );
    }

    const username =
      typeof body.username === "string"
        ? body.username.trim().toLowerCase()
        : "";

    const password =
      typeof body.password === "string"
        ? body.password
        : "";

    if (
      !/^[a-z0-9._-]{3,32}$/.test(username) ||
      password.length < 1 ||
      password.length > 128
    ) {
      return invalidCredentials();
    }

    // Check public Supabase configuration.
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const publishableKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !publishableKey) {
      console.error("Admin login: Supabase public configuration is missing.");
      return serverError("Authentication is not configured.");
    }

    // Step 1: Find the administrator using their username.
    const { data: adminAccount, error: lookupError } =
      await supabaseAdmin
        .from("admin_accounts")
        .select("user_id")
        .eq("username", username)
        .maybeSingle();

    if (lookupError) {
      console.error("Admin account lookup failed:", {
        message: lookupError.message,
        code: lookupError.code,
        details: lookupError.details,
        hint: lookupError.hint,
      });

      return serverError();
    }

    if (!adminAccount) {
      console.warn("Admin login rejected: account not found.");
      return invalidCredentials();
    }

    // Step 2: Verify the administrator role.
    const { data: roleRecord, error: roleError } =
      await supabaseAdmin
        .from("user_roles")
        .select("role")
        .eq("user_id", adminAccount.user_id)
        .maybeSingle();

    if (roleError) {
      console.error("Admin role verification failed:", {
        message: roleError.message,
        code: roleError.code,
        details: roleError.details,
        hint: roleError.hint,
      });

      return serverError();
    }

    if (roleRecord?.role !== "admin") {
      console.warn("Admin login rejected: account does not have admin role.");
      return invalidCredentials();
    }

    // Step 3: Get the email linked to the Supabase Auth account.
    const {
      data: authData,
      error: userError,
    } = await supabaseAdmin.auth.admin.getUserById(
      adminAccount.user_id
    );

    if (userError || !authData.user?.email) {
      console.error("Admin Auth user lookup failed:", {
        message: userError?.message,
        code: userError?.code,
      });

      return invalidCredentials();
    }

    const adminEmail = authData.user.email;

    // Step 4: Prepare a response that can store Supabase session cookies.
    const response = NextResponse.json(
      { success: true },
      { headers: noCacheHeaders }
    );

    // Step 5: Authenticate with Supabase using the account email and password.
    const supabase = createServerClient(
      supabaseUrl,
      publishableKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },

          setAll(cookiesToSet, headers) {
            cookiesToSet.forEach(({ name, value, options }) => {
              response.cookies.set(name, value, options);
            });

            Object.entries(headers).forEach(([key, value]) => {
              response.headers.set(key, value);
            });
          },
        },
      }
    );

    const {
      data: signedInData,
      error: signInError,
    } = await supabase.auth.signInWithPassword({
      email: adminEmail,
      password,
    });

    if (
      signInError ||
      signedInData.user?.id !== adminAccount.user_id
    ) {
      console.warn("Admin login rejected: Supabase authentication failed.");
      return invalidCredentials();
    }

    // Authentication successful. Return the response with session cookies.
    return response;

  } catch (error) {
    console.error(
      "Unexpected admin login error:",
      error instanceof Error ? error.message : "Unknown error"
    );

    return serverError("Something went wrong. Please try again.");
  }
}
