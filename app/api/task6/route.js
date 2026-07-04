import { NextResponse } from "next/server";
import { loadApps } from "../../../lib/loadData";
import { computeTask6 } from "../../../lib/tasks/task6";
import { isWithinISTWindow, formatISTWindowLabel } from "../../../lib/helpers";

export const dynamic = "force-dynamic";

const START = 16; // 4 PM
const END = 18; // 6 PM

export async function GET() {
  if (!isWithinISTWindow(START, END)) {
    return NextResponse.json({
      visible: false,
      window: formatISTWindowLabel(START, END),
    });
  }
  const apps = loadApps();
  const data = computeTask6(apps);
  return NextResponse.json({
    visible: true,
    window: formatISTWindowLabel(START, END),
    data,
  });
}
