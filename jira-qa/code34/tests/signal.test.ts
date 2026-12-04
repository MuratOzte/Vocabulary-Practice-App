export async function checkReject(rejecting: Promise<unknown>) {
  await rejecting;
}
