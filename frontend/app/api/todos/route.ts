import { NextRequest } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

function backendUrl(request: NextRequest) {
  const url = new URL("/todos", BACKEND_URL);

  request.nextUrl.searchParams.forEach((value, key) => {
    url.searchParams.set(key, value);
  });

  return url;
}

export async function GET(request: NextRequest) {
  const response = await fetch(backendUrl(request), {
    cache: "no-store",
  });
  const data = await response.json();

  return Response.json(data, { status: response.status });
}

export async function POST(request: Request) {
  const response = await fetch(new URL("/todos", BACKEND_URL), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(await request.json()),
  });
  const data = await response.json();

  return Response.json(data, { status: response.status });
}

