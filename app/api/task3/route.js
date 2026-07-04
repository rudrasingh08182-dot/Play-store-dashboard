import { NextResponse } from "next/server";
import { loadApps } from "../../../lib/loadData";
import { computeTask3 } from "../../../lib/tasks/task3";
import { isWithinISTWindow, formatISTWindowLabel } from "../../../lib/helpers";

export const dynamic = "force-dynamic";

const START = 13; // 1 PM
const END = 14; // 2 PM

export async function GET() {
  if (!isWithinISTWindow(START, END)) {
    return NextResponse.json({
      visible: false,
      window: formatISTWindowLabel(START, END),
    });
  }
  const apps = loadApps();
  const data = computeTask3(apps);
  return NextResponse.json({
    visible: true,
    window: formatISTWindowLabel(START, END),
    data,
  });
}
