import { NextResponse } from "next/server";
import { graphql } from "graphql";
import schema from "@/graphql/schema";

export async function POST(req: Request) {
  const body = await req.json();

  const result = await graphql({
    schema,
    source: body.query,
    variableValues: body.variables,
    contextValue: {},
  });

  return NextResponse.json(result);
}
