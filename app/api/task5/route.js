import { NextResponse } from "next/server";
import { loadApps, loadReviewSentiment } from "../../../lib/loadData";
import { computeTask5 } from "../../../lib/tasks/task5";
import { isWithinISTWindow, formatISTWindowLabel } from "../../../lib/helpers";

export const dynamic = "force-dynamic";

const START = 17; // 5 PM
const END = 19; // 7 PM

export async function GET() {
  if (!isWithinISTWindow(START, END)) {
    return NextResponse.json({
      visible: false,
      window: formatISTWindowLabel(START, END),
    });
  }
  const apps = loadApps();
  const sentiment = loadReviewSentiment();
  const data = computeTask5(apps, sentiment);
  return NextResponse.json({
    visible: true,
    window: formatISTWindowLabel(START, END),
    data,
  });
}
