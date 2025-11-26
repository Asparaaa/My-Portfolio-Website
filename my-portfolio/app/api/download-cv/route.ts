import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export async function GET() {
  // 1. Tentukan lokasi file
  // process.cwd() = folder project kamu (root)
  // Kita cari folder 'private-files' dan file 'cv-saya.pdf'
  const filePath = path.join(
    process.cwd(),
    "private-files",
    "CV - Sulthan Saladin Ramadhana Sulun.pdf"
  );

  try {
    // 2. Baca filenya dari hard drive server
    const fileBuffer = await readFile(filePath);

    // 3. Kirim balik ke browser dengan instruksi "Download Aku!"
    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        // 'attachment' = paksa download
        // filename = nama file pas didownload user
        "Content-Disposition": `attachment; filename="CV - Sulthan Saladin Ramadhana Sulun.pdf"`,
      },
    });
  } catch (error) {
    console.error("Gagal baca file:", error);
    return new NextResponse("File tidak ditemukan di server", { status: 404 });
  }
}
