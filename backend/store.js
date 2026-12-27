import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

export class Conflict extends Error {}
export const storage = {
  async read(path) {
    const result = await get(path, { access: "private", useCache: false });
    if (!result) return null;
    return {
      record: await new Response(result.stream).json(),
      etag: result.blob.etag,
    };
  },
  async write(path, record, etag) {
    try {
      await put(path, JSON.stringify(record), {
        access: "private",
        addRandomSuffix: false,
        contentType: "application/json",
        ...(etag
          ? { allowOverwrite: true, ifMatch: etag }
          : { allowOverwrite: false }),
      });
    } catch (error) {
      if (
        error instanceof BlobPreconditionFailedError ||
        (!etag && /already exists/i.test(error.message))
      )
        throw new Conflict();
      throw error;
    }
  },
};
