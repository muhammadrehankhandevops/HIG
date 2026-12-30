import "server-only";
import { GetObjectCommand, PutObjectCommand, S3Client, S3ServiceException } from "@aws-sdk/client-s3";

/* Blog images live in a private S3 bucket, under <S3_PREFIX>/blog/. Visitors never talk to S3: the app
   serves the files at /uploads/<file>, so the key only needs s3:PutObject and s3:GetObject on that prefix. */

function env(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not set.`);
  return value;
}

/** The bucket is shared with other projects, so without a prefix nothing is read or written. */
function location(file: string) {
  const prefix = env("S3_PREFIX").replace(/^\/+|\/+$/g, "");
  if (!prefix) throw new Error("S3_PREFIX must name a folder.");
  return { Bucket: env("S3_BUCKET"), Key: `${prefix}/blog/${file}` };
}

let client: S3Client | undefined;

function s3(): S3Client {
  return (client ??= new S3Client({
    region: env("AWS_REGION"),
    credentials: { accessKeyId: env("AWS_ACCESS_KEY_ID"), secretAccessKey: env("AWS_SECRET_ACCESS_KEY") },
    requestHandler: { connectionTimeout: 5000, requestTimeout: 30_000 },
  }));
}

export async function putImage(file: string, bytes: Uint8Array, contentType: string): Promise<void> {
  await s3().send(new PutObjectCommand({ ...location(file), Body: bytes, ContentType: contentType }));
}

/** The image's bytes, or null when there is no such file. */
export async function getImage(file: string): Promise<Uint8Array<ArrayBuffer> | null> {
  try {
    const { Body } = await s3().send(new GetObjectCommand(location(file)));
    return Body ? new Uint8Array(await Body.transformToByteArray()) : null;
  } catch (err) {
    if (!(err instanceof S3ServiceException)) throw err;
    const status = err.$metadata.httpStatusCode;
    if (status === 404) return null;
    // Without s3:ListBucket, S3 also answers 403 "AccessDenied" for a file that does not exist.
    if (status === 403 && err.name === "AccessDenied") {
      console.error(`Blog image ${file}: S3 answered AccessDenied (missing file, or no s3:GetObject on the prefix).`);
      return null;
    }
    throw err;
  }
}
