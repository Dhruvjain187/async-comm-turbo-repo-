"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:5000";

async function getAuthHeaders() {
  const session = await getServerSession(authOptions);

  if (!session || !(session as any)?.backendToken) {
    throw new Error("Unauthorized");
  }

  return {
    Authorization: `Bearer ${(session as any).backendToken}`,
    "Content-Type": "application/json",
  };
}


export async function getAllKnowledge() {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_BASE_URL}/knowledge`, {
    method: "GET",
    headers,
    cache: "no-store", // important for fresh async updates
  });

  if (!res.ok) {
    throw new Error("Failed to fetch knowledge");
  }

  return res.json();
}

/**
 * Create knowledge
 */
export async function createKnowledge(data: {
  title: string;
  content: string;
}) {
  const headers = await getAuthHeaders();

  const res = await fetch(`${API_BASE_URL}/knowledge`, {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to create knowledge");
  }

  return res.json();
}