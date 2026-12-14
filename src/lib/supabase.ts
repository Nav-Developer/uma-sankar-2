import { createClient } from "@supabase/supabase-js";

export interface SupabaseBookingInput {
  bookingRef: string;
  submittedIst: string;
  sessionMode: string;
  sessionTypeLabel: string;
  sessionFee: string;
  topic: string;
  language: string;
  name: string;
  preferredTime: string;
  city: string;
  email: string;
  question: string;
  receiptLink: string;
  receiptFileId: string;
  receiptFileName: string;
  mimeType: string;
  sizeBytes: number;
  fileBuffer: Buffer;
}

export interface SupabaseSaveResult {
  saved: boolean;
  skipped: boolean;
  recordId?: string;
  storagePath?: string;
}

/**
 * Saves the booking record (and optional storage backup) to Supabase when configured.
 */
export async function saveBookingToSupabase(
  input: SupabaseBookingInput,
): Promise<SupabaseSaveResult> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.info(
      "Supabase env vars (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY) not set; skipping Supabase DB insert.",
    );
    return { saved: false, skipped: true };
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const tableName =
    process.env.SUPABASE_BOOKINGS_TABLE?.trim() || "bookings";
  const storageBucket = process.env.SUPABASE_STORAGE_BUCKET?.trim();
  let storagePath: string | undefined;

  if (storageBucket) {
    const objectPath = `receipts/${input.receiptFileName}`;
    const { error: uploadError } = await supabase.storage
      .from(storageBucket)
      .upload(objectPath, input.fileBuffer, {
        contentType: input.mimeType,
        upsert: false,
      });

    if (uploadError) {
      throw new Error(
        `Supabase storage upload failed: ${uploadError.message}`,
      );
    }
    storagePath = objectPath;
  }

  const { data, error } = await supabase
    .from(tableName)
    .insert({
      booking_ref: input.bookingRef,
      submitted_ist: input.submittedIst,
      session_mode: input.sessionMode,
      session_type: input.sessionTypeLabel,
      session_fee: input.sessionFee,
      topic: input.topic,
      language: input.language,
      name: input.name,
      preferred_time: input.preferredTime,
      city: input.city,
      email: input.email,
      question: input.question || null,
      receipt_link: input.receiptLink,
      receipt_file_id: input.receiptFileId,
      receipt_file_name: input.receiptFileName,
      receipt_mime_type: input.mimeType,
      receipt_size_bytes: input.sizeBytes,
      supabase_storage_path: storagePath ?? null,
      status: "Pending",
    })
    .select("id")
    .single();

  if (error) {
    throw new Error(`Supabase DB insert failed: ${error.message}`);
  }

  return {
    saved: true,
    skipped: false,
    recordId: data?.id ? String(data.id) : undefined,
    storagePath,
  };
}
