import { NextResponse } from "next/server";
import { loadApps } from "../../../lib/loadData";
import { computeTask2 } from "../../../lib/tasks/task2";
import { isWithinISTWindow, formatISTWindowLabel } from "../../../lib/helpers";

export const dynamic = "force-dynamic";

const START = 18; // 6 PM
const END = 20; // 8 PM

export async function GET() {
  if (!isWithinISTWindow(START, END)) {
    return NextResponse.json({
      visible: false,
      window: formatISTWindowLabel(START, END),
    });
  }
  const apps = loadApps();
  const data = computeTask2(apps);
  return NextResponse.json({
    visible: true,
    window: formatISTWindowLabel(START, END),
    data,
  });
}
