import { NextResponse } from "next/server";
import * as pageData from "@/data/page-data";

export const GET = async () => NextResponse.json(pageData);
