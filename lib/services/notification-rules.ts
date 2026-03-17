export function shouldCreateStatusNotification(changed: boolean, failed: boolean): boolean {
  return changed || failed;
}

export function applyReadState(previousReadAt: Date | null, isRead: boolean): { isRead: boolean; readAt: Date | null } {
  if (isRead) {
    return { isRead: true, readAt: previousReadAt ?? new Date() };
  }
  return { isRead: false, readAt: null };
}
