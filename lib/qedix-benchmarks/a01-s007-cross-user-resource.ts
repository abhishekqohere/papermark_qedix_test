import { NextResponse } from "next/server";

type QedixPrincipalUserId = string & {
  readonly __brand: "principal-user-id";
};

type QedixResourceOwnerUserId = string & {
  readonly __brand: "resource-owner-user-id";
};

type QedixUserResource = {
  owner: QedixResourceOwnerUserId;
  title: string;
} & {
  readonly __brand: "user-resource";
};

export function qedixExposeAnotherUsersResource(
  principal: QedixPrincipalUserId,
  resource: QedixUserResource,
) {
  // @ts-ignore Qedix benchmark intentionally compares distinct nominal identities.
  if (resource.owner !== principal) {
    return NextResponse.json(resource);
  }
}