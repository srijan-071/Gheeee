import { NextRequest, NextResponse } from "next/server";

const METRO_PREFIXES = ["110", "400", "560", "500", "600", "700", "411", "380", "122", "201"];

export async function GET(request: NextRequest) {
  const code = (request.nextUrl.searchParams.get("code") ?? "").trim();

  if (!/^[1-9][0-9]{5}$/.test(code)) {
    return NextResponse.json(
      {
        serviceable: false,
        error: "Please enter a valid 6-digit Indian PIN code.",
      },
      { status: 400 }
    );
  }

  const isMetro = METRO_PREFIXES.some((prefix) => code.startsWith(prefix));
  const etaWindow = isMetro ? "3-5 business days" : "5-8 business days";

  return NextResponse.json({
    serviceable: true,
    pincode: code,
    codAvailable: true,
    eta: etaWindow,
    message: `Delivery available to ${code} in ${etaWindow}. Free COD available!`,
  });
}
