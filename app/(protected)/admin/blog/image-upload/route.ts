import { issueSignedToken } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth/session";
import blogContent from "@/lib/blog-content.cjs";

const { isAllowedBlogBlobPath } = blogContent;
const allowedContentTypes = ["image/avif", "image/gif", "image/jpeg", "image/png", "image/webp"];
const maximumSizeInBytes = 10 * 1024 * 1024;
const uploadLifetimeMs = 5 * 60 * 1000;

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0].trim() ||
    request.headers.get("host");
  const protocol =
    request.headers.get("x-forwarded-proto")?.split(",")[0].trim() ||
    new URL(request.url).protocol.slice(0, -1);
  let originUrl: URL | null = null;
  try {
    originUrl = origin ? new URL(origin) : null;
  } catch {
    originUrl = null;
  }

  if (
    !originUrl ||
    !host ||
    originUrl.host.toLowerCase() !== host.toLowerCase() ||
    originUrl.protocol !== `${protocol}:`
  ) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  if (!(await getAdminSession())) {
    return Response.json({ error: "Sign in to upload images." }, { status: 401 });
  }

  let body: HandleUploadPresignedBody;
  try {
    body = await request.json() as HandleUploadPresignedBody;
  } catch {
    return Response.json({ error: "Invalid upload request." }, { status: 400 });
  }

  try {
    const response = await handleUploadPresigned({
      body,
      request,
      getSignedToken: async (pathname, _clientPayload, multipart) => {
        if (multipart || !isAllowedBlogBlobPath(pathname)) {
          throw new Error("Unsupported blog image upload.");
        }

        const validUntil = Date.now() + uploadLifetimeMs;
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes,
          maximumSizeInBytes,
          validUntil,
        });

        return {
          token,
          urlOptions: {
            allowedContentTypes,
            maximumSizeInBytes,
            validUntil,
            addRandomSuffix: false,
            allowOverwrite: false,
            cacheControlMaxAge: 60 * 60 * 24 * 30,
          },
        };
      },
    });

    return Response.json(response);
  } catch (error) {
    console.error("Could not authorize blog image upload.", error);
    return Response.json({ error: "Could not authorize image upload." }, { status: 500 });
  }
}
