import { NextResponse } from "next/server";
import { loadApps } from "../../../lib/loadData";
import { computeTask1 } from "../../../lib/tasks/task1";
import { isWithinISTWindow, formatISTWindowLabel } from "../../../lib/helpers";

export const dynamic = "force-dynamic";

const START = 15; // 3 PM
const END = 17; // 5 PM

export async function GET() {
  if (!isWithinISTWindow(START, END)) {
    return NextResponse.json({
      visible: false,
      window: formatISTWindowLabel(START, END),
    });
  }
  const apps = loadApps();
  const data = computeTask1(apps);
  return NextResponse.json({
    visible: true,
    window: formatISTWindowLabel(START, END),
    data,
  });
}
